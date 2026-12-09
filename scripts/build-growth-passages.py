#!/usr/bin/env python3
"""Build original plain-word readings for new public-domain KJV passages.

The King James text is public domain. Plain words are a simple explanation
written for Easy Yoke, not a copyrighted modern translation.
"""

from __future__ import annotations

import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BIBLE = Path("/tmp/en_kjv.json")
EXISTING = Path("/tmp/existing-keys.txt")
OUT = ROOT / "prisma" / "growth-passages.ts"

EXACT = {
    "thee": "you",
    "thou": "you",
    "thy": "your",
    "ye": "you",
    "unto": "to",
    "hath": "has",
    "hast": "have",
    "hadst": "had",
    "shalt": "shall",
    "wilt": "will",
    "doth": "does",
    "dost": "do",
    "doest": "do",
    "doeth": "does",
    "wast": "were",
    "wert": "were",
    "saith": "says",
    "spake": "spoke",
    "behold": "see",
    "yea": "yes",
    "nay": "no",
    "nigh": "near",
    "whosoever": "whoever",
    "whoso": "whoever",
    "wherefore": "so",
    "whilst": "while",
    "amongst": "among",
    "verily": "truly",
    "therein": "in it",
    "thereof": "of it",
    "thereon": "on it",
    "thereby": "by that",
    "brethren": "brothers and sisters",
    "lest": "or else",
}

SILENT_E = {
    "make", "take", "love", "live", "give", "write", "hide", "rise", "praise", "cause",
    "serve", "save", "move", "prove", "forgive", "restore", "prepare", "declare",
    "rejoice", "believe", "receive", "leave", "please", "cease", "increase", "continue",
    "shine", "abide", "guide", "divide", "provide", "invite", "come", "awake", "forsake",
    "partake", "shake", "desire", "require", "inquire", "retire", "fire", "admire",
    "conceive", "perceive", "deceive", "relieve", "grieve", "achieve", "believe",
    "praise", "raise", "refuse", "confuse", "use", "lose", "choose", "whose",
    "create", "hate", "complete", "delete", "note", "hope", "care", "share",
    "rule", "smile", "change", "charge", "clothe", "breathe", "bathe", "soothe",
    "assure", "endure", "secure", "measure", "treasure", "promise", "practise",
    "practice", "notice", "sacrifice", "rejoice", "suffice", "entice", "rejoice",
    "oppose", "suppose", "compose", "expose", "close", "lose", "whose",
    "have", "give", "live", "love", "move", "prove", "remove", "approve",
    "behave", "forgive", "misgive", "outlive", "relive", "revive", "survive",
    "arrive", "derive", "strive", "drive", "thrive", "contrive",
    "make", "remake", "unmake", "partake", "undertake", "overtake", "mistake",
    "shake", "forsake", "awake", "take", "retake", "intake",
    "write", "rewrite", "underwrite", "hide", "abide", "reside", "confide",
    "guide", "divide", "provide", "decide", "coincide",
    "rise", "arise", "uprise", "praise", "appraise", "raise",
    "cause", "because", "pause", "clause",
    "serve", "deserve", "reserve", "preserve", "observe", "conserve",
    "save", "behave", "shave", "grave", "brave", "have",
    "declare", "prepare", "compare", "share", "spare", "stare", "care", "bare",
    "restore", "ignore", "explore", "implore", "adore", "deplore",
    "continue", "argue", "rescue", "value", "issue", "pursue",
    "please", "appease", "cease", "decrease", "increase", "release",
    "leave", "cleave", "weave", "heave", "bereave",
    "believe", "relieve", "grieve", "achieve", "receive", "conceive", "perceive",
    "deceive", "reprieve",
    "shine", "whine", "refine", "combine", "decline", "incline", "define",
    "refine", "opine", "divine",
    "invite", "excite", "ignite", "unite", "recite", "smite",
    "rejoice", "rejoice",
    "clothe", "loathe", "soothe", "breathe", "sheathe",
    "come", "become", "overcome",
    "forgive", "give", "misgive",
    "lose", "whose", "choose", "use", "abuse", "excuse", "refuse", "confuse",
    "close", "expose", "impose", "compose", "propose", "suppose", "oppose",
    "promise", "comprise", "surprise", "despise", "rise",
    "exercise", "advise", "revise", "supervise",
    "sacrifice", "suffice", "notice", "rejoice",
    "create", "hate", "relate", "inflate", "state", "abate",
    "complete", "delete", "secrete",
    "rule", "overrule",
    "change", "exchange", "range",
    "charge", "discharge", "enlarge",
    "measure", "treasure", "leisure", "pleasure",
    "assure", "ensure", "insure", "reassure", "endure", "secure", "procure",
    "pure", "cure", "endure",
    "desire", "require", "inquire", "acquire", "retire", "admire", "inspire",
    "respire", "transpire", "aspire", "perspire",
    "fire", "hire", "wire",
    "move", "remove", "prove", "approve", "improve", "reprove",
    "love", "glove",
    "live", "alive",
    "serve",
    "save",
    "praise",
    "cause",
    "make",
    "take",
    "write",
    "hide",
    "abide",
    "guide",
    "shine",
    "prepare",
    "declare",
    "restore",
    "forgive",
    "receive",
    "believe",
    "leave",
    "please",
    "increase",
    "continue",
    "rejoice",
    "provide",
    "divide",
    "invite",
    "awake",
    "forsake",
    "shake",
}

KEEP_EST = {
    "rest", "best", "nest", "west", "forest", "honest", "earnest", "finest", "jest",
    "test", "guest", "chest", "harvest", "interest", "manifest", "tempest", "priest",
    "greatest", "smallest", "highest", "lowest", "dearest", "nearest", "longest",
    "strongest", "kindest", "wisest", "fairest", "purest", "holiest", "eldest",
    "youngest", "richest", "poorest", "darkest", "brightest", "softest", "hardest",
    "gentlest", "sweetest", "deepest", "earliest", "latest", "truest", "fullest",
}


def jround(value: float) -> int:
    return math.floor(value + 0.5)


def de_eth(low: str) -> str | None:
    # twentieth, thirtieth, and the like. Verb forms such as crieth still end in ieth.
    if low.endswith("tieth") or not low.endswith("eth") or len(low) <= 4:
        return None
    stem = low[:-3]
    special = {
        "com": "comes", "becom": "becomes", "overcom": "overcomes",
        "go": "goes", "do": "does", "sai": "says", "li": "lies", "cri": "cries",
        "draw": "draws", "fly": "flies", "seek": "seeks", "ha": "has",
    }
    if stem in special:
        return special[stem]
    if len(stem) >= 2 and stem[-1] == stem[-2] and stem[-1] not in "aeiou":
        base = stem[:-1]
        if base + "e" in SILENT_E:
            return base + "es" if base.endswith(("s", "x", "z", "ch", "sh")) else base + "e" + "s" if False else (base + "es" if base[-1] in "sxz" else base + "s")
        return base + "s"
    if stem + "e" in SILENT_E:
        verb = stem + "e"
        if verb.endswith(("s", "x", "z", "ch", "sh")):
            return verb + "es"
        return verb + "s"
    if stem.endswith("y") and len(stem) > 1 and stem[-2] not in "aeiou":
        return stem[:-1] + "ies"
    if stem.endswith(("s", "x", "z", "ch", "sh")):
        return stem + "es"
    if stem.endswith("o") and not stem.endswith(("oo", "eo")):
        return stem + "es"
    return stem + "s"


def de_est(low: str) -> str | None:
    if low in KEEP_EST or not low.endswith("est") or len(low) < 5:
        return None
    stem = low[:-3]
    if stem + "e" in SILENT_E:
        return stem + "e"
    if len(stem) >= 2 and stem[-1] == stem[-2] and stem[-1] not in "aeiou":
        return stem[:-1]
    return stem


def gloss(text: str) -> str:
    text = text.replace("—", " ").replace("–", " ")
    text = re.sub(r"\bmine\b(?=\s+[A-Za-z])", "my", text, flags=re.I)
    text = re.sub(r"\bthine\b(?=\s+[A-Za-z])", "your", text, flags=re.I)
    text = re.sub(r"\bthine\b", "yours", text, flags=re.I)

    def repl_token(match: re.Match[str]) -> str:
        pre, core, post = match.group(1), match.group(2), match.group(3)
        low = core.lower()
        if low == "lord" and core.isupper():
            out = "Lord"
        elif low == "god" and core.isupper():
            out = "God"
        elif low in EXACT:
            out = EXACT[low]
        else:
            eth = de_eth(low)
            out = eth if eth else core
        if core[:1].isupper() and out[:1].islower():
            out = out[:1].upper() + out[1:]
        return pre + out + post

    text = re.sub(r"([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)", repl_token, text)
    parts = re.split(r"(\s+)", text)
    rebuilt: list[str] = []
    prev = ""
    for part in parts:
        if part.isspace() or part == "":
            rebuilt.append(part)
            continue
        match = re.match(r"^([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)$", part)
        if not match:
            rebuilt.append(part)
            prev = part
            continue
        pre, core, post = match.groups()
        low = core.lower()
        out = core
        if prev.lower() in {"you", "thou"}:
            if low == "art":
                out = "are"
            else:
                est = de_est(low)
                if est and low.endswith("est") and low not in KEEP_EST:
                    out = est
        if core[:1].isupper() and out[:1].islower():
            out = out[:1].upper() + out[1:]
        rebuilt.append(pre + out + post)
        prev = out
    text = "".join(rebuilt)
    fixes = {
        "forgav": "forgave",
        "forgavest": "forgave",
        "bringest": "bring",
        "sayest": "say",
        "speakest": "speak",
        "believest": "believe",
        "crieth": "cries",
        "flieth": "flies",
        "pitieth": "pities",
        "justifieth": "justifies",
        "shew": "show",
        "shewest": "show",
        "sheweth": "shows",
        "whither": "where",
        "whithersoever": "wherever",
        "hither": "here",
        "thither": "there",
        "art": "are",
    }

    def fix_token(match: re.Match[str]) -> str:
        pre, core, post = match.group(1), match.group(2), match.group(3)
        out = fixes.get(core.lower())
        if not out:
            return match.group(0)
        if core[:1].isupper():
            out = out[:1].upper() + out[1:]
        return pre + out + post

    return re.sub(r"([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)", fix_token, text)


def words(value: str) -> int:
    return len([part for part in value.strip().split() if part])


def in_band(text: str, plain: str) -> bool:
    source = words(text)
    plain_n = words(plain)
    if source <= 8:
        low, high = max(1, source - 4), source + 14
    else:
        low, high = jround(source * 0.6), jround(source * 1.55)
    return low <= plain_n <= high


NOTES = {
    "fear": [
        "Fear can sit down. You do not have to send it away before you are held.",
        "A frightened heart is still a place God can come near.",
        "You may feel small. That does not mean you are left alone.",
        "Courage here is quiet. It can be as small as staying.",
        "Night fear is not a failure. Company can be unseen and still real.",
        "You do not have to be brave in a loud way.",
        "When worry rises, these words can sit beside it.",
        "Being afraid and being loved can happen in the same hour.",
        "Nothing in this line asks you to hurry your heart.",
        "A steady presence can be enough when the feeling is loud.",
        "You can tell the truth about fear without being scolded.",
        "Help does not wait for you to look composed.",
    ],
    "anger": [
        "Anger can be named without being obeyed.",
        "A hot feeling is allowed to cool. No one is rushing you.",
        "Soft words are a kindness, including toward yourself.",
        "You can set the heat down for a moment and still be honest.",
        "Being wronged is real. Revenge does not have to be the next step.",
        "Patience is not pretending you feel nothing.",
        "A slow reply can be a gentle strength.",
        "The feeling can pass through without taking the whole day.",
        "You may step away and still be faithful.",
        "Quiet is sometimes the braver answer.",
        "Anger does not get the last word unless you hand it over.",
        "There is room to be stirred and still choose peace.",
    ],
    "shame": [
        "Shame can tell the truth and still be met with mercy.",
        "A stained feeling is not the end of the story.",
        "You can come close before you feel clean.",
        "Guilt can be spoken. It does not have to be carried in secret forever.",
        "Mercy is wider than the worst thing you remember.",
        "You are not asked to earn your way back into kindness.",
        "A sorry heart is not turned away.",
        "The past can be named without becoming your name.",
        "Forgiveness is offered, not dangled.",
        "You may be honest and still be welcome.",
        "What you hide can be brought into a gentle light.",
        "Love does not wait until you have a tidy explanation.",
    ],
    "waiting": [
        "Waiting is not the same as being forgotten.",
        "A delayed hope can still be a living hope.",
        "You do not have to fill the silence to make it holy.",
        "Strength can arrive slowly, like morning.",
        "The pause is part of the story, not a mistake in it.",
        "You may be tired of waiting. That tiredness is understood.",
        "Nothing here shames a long season.",
        "Quiet trust can be very small and still be real.",
        "A closed day is not a closed future.",
        "You can rest while you wait. Rest is not giving up.",
        "Time in God's hands is not wasted time.",
        "Hope can sit with you without making promises about the clock.",
    ],
    "temptation": [
        "A pull does not mean you have already lost.",
        "You can tell the truth about a craving and still be helped.",
        "There is a way through, and you do not walk it alone.",
        "Wanting the wrong thing is a human hour, not a final verdict.",
        "A small no, said gently, still counts.",
        "You can ask for help before the moment gets loud.",
        "Temptation is common. Shame does not have to follow it home.",
        "Strength here looks like staying near people who are kind.",
        "You may begin again in the same day.",
        "The desire can be named without being fed.",
        "A way out can be quiet: a walk, a prayer, a friend.",
        "You are not strange for struggling. Company exists for this.",
    ],
    "caregiving": [
        "Caring for someone is holy work, and it is also tiring.",
        "You may love a person and still need rest.",
        "Carrying another does not mean you must hide your own weight.",
        "Gentle hands matter, including when they are your own and they are weary.",
        "Help can be shared. You were not meant to be the only one.",
        "A tired caregiver is still a loving one.",
        "Small care counts: water, a seat, a quiet hour.",
        "You can ask to be cared for too.",
        "Strength for this day can be ordinary and enough.",
        "Being near the sick or the sad is a kind of prayer.",
        "You do not have to do this perfectly to do it faithfully.",
        "Rest is part of caring, not a break from love.",
    ],
    "marriage": [
        "Love in a home can be gentle and ordinary.",
        "Two people can be a shelter for one another.",
        "Kindness in the small hours is a form of faithfulness.",
        "A marriage can hold both joy and unfinished pain.",
        "Staying tender is a daily kindness, not a performance.",
        "You can be honest with the person beside you and still be soft.",
        "Promises are lived in dishes, silence, and returning.",
        "Being one does not mean losing your own soul.",
        "A hard season in love is not a reason for contempt.",
        "Warmth can be rebuilt in small, unhurried ways.",
        "Faithfulness looks like presence more than speeches.",
        "Love keeps no score in this room. It just stays.",
    ],
    "parenting": [
        "Children are a trust, not a project to perfect.",
        "A parent's love can be tired and still be true.",
        "Teaching can be slow. Children learn from a calm voice.",
        "You do not have to have every answer at bedtime.",
        "Little ones are welcome close, questions and all.",
        "Correction can be gentle and still be clear.",
        "A home is built from ordinary repeated kindness.",
        "You may grieve the parent you wish you had, and still love your children.",
        "God's care for you is the well you draw from for them.",
        "Presence is a gift, even when the day was messy.",
        "You can begin again after a sharp word.",
        "Being a parent is holy work done in a very human house.",
    ],
    "sleepless": [
        "A wakeful night is not a moral failure.",
        "Rest is a gift, not a prize you must win.",
        "You can lie in the dark and still be kept.",
        "Sleep may come slowly. You do not have to chase it.",
        "The night is not empty just because you are awake in it.",
        "A quiet verse can be company when the house is still.",
        "You may put the list down. It will wait until morning.",
        "God does not sleep on the watch while you are restless.",
        "Weariness is a true feeling. It can be brought here.",
        "The body is allowed to rest without earning it.",
        "Night thoughts can be set beside a psalm and left there.",
        "Morning will come. Until then, you are not alone in the dark.",
    ],
    "peace": [
        "Peace here is a presence, not a demand to feel calm.",
        "A quiet heart can be given, not manufactured.",
        "You may keep this near when the room is noisy.",
        "Peace can sit with unfinished problems.",
        "Stillness is offered. It is not a test.",
        "You do not have to understand everything to be steadied.",
        "A gentle word can lower the shoulders.",
        "Peace with God can begin before the day is sorted.",
        "The world can be loud and this line can stay soft.",
        "You are allowed to stop striving for a little while.",
        "Rest and trust can share the same breath.",
        "Nothing in this passage hurries you toward a feeling.",
    ],
    "joy": [
        "Joy can be quiet. It does not have to clap.",
        "Gladness is allowed even if sorrow is still in the room.",
        "A small thanks is a real joy.",
        "You may smile without explaining it.",
        "Joy after weeping is not a betrayal of the tears.",
        "Light can visit a heavy day for a moment. Let it.",
        "Praise can be as simple as noticing goodness.",
        "Happiness here is a gift, not a performance.",
        "You can be glad and still be honest about pain.",
        "A song in a low season is still a true song.",
        "Joy does not cancel grief. It can sit beside it.",
        "This gladness is gentle. It does not demand a bigger smile.",
    ],
    "purpose": [
        "Your days are held, even the ordinary ones.",
        "Purpose can look like faithfulness in a small task.",
        "You do not have to see the whole path to take a kind step.",
        "Being made with care is already a kind of calling.",
        "Work and love can both be offered simply.",
        "A hidden life is not a wasted life.",
        "God's kindness has a direction, and it includes you.",
        "You may ask what you are for without panic.",
        "Meaning can arrive through love of neighbor, not a grand plan.",
        "Today's obedience can be quiet and still matter.",
        "You are not late to a purpose that mercy is writing.",
        "A life given to love is not a small life.",
    ],
}

TOPICS: dict[str, list[tuple[str, int, int] | tuple[str, int, int, int]]] = {
    "fear": [
        ("Psalms", 27, 1), ("Psalms", 56, 3), ("Isaiah", 41, 13), ("Deuteronomy", 31, 6),
        ("Joshua", 1, 9), ("Psalms", 34, 4), ("Isaiah", 43, 1), ("Psalms", 118, 6),
        ("Hebrews", 13, 6), ("Isaiah", 12, 2), ("Psalms", 112, 7), ("Luke", 12, 32),
        ("Psalms", 46, 2), ("Mark", 4, 40), ("Genesis", 15, 1), ("Nahum", 1, 7),
    ],
    "anger": [
        ("Ephesians", 4, 26), ("James", 1, 19), ("Psalms", 37, 8), ("Proverbs", 14, 29),
        ("Ecclesiastes", 7, 9), ("Proverbs", 16, 32), ("James", 1, 20), ("Proverbs", 19, 11),
        ("Psalms", 4, 4), ("Proverbs", 29, 11), ("Romans", 12, 19), ("Proverbs", 15, 18),
        ("Proverbs", 22, 24), ("Colossians", 3, 8), ("Proverbs", 25, 28), ("James", 1, 19, 20),
    ],
    "shame": [
        ("Psalms", 32, 5), ("Isaiah", 1, 18), ("Psalms", 103, 12), ("Micah", 7, 18),
        ("Psalms", 51, 10), ("Isaiah", 43, 25), ("Psalms", 32, 1), ("Romans", 5, 8),
        ("Psalms", 34, 5), ("Isaiah", 54, 4), ("Psalms", 51, 17), ("Joel", 2, 13),
        ("Hebrews", 8, 12), ("Romans", 8, 33), ("Isaiah", 44, 22), ("Psalms", 51, 1),
    ],
    "waiting": [
        ("Psalms", 27, 14), ("Isaiah", 40, 31), ("Lamentations", 3, 25), ("Psalms", 37, 7),
        ("Psalms", 130, 5), ("Habakkuk", 2, 3), ("Romans", 8, 25), ("Micah", 7, 7),
        ("Isaiah", 30, 18), ("Psalms", 62, 5), ("Psalms", 33, 20), ("Lamentations", 3, 26),
        ("James", 5, 7), ("Psalms", 130, 6), ("Hosea", 12, 6), ("Psalms", 37, 34),
    ],
    "temptation": [
        ("Matthew", 6, 13), ("James", 1, 12), ("Hebrews", 2, 18), ("Hebrews", 4, 15),
        ("James", 4, 7), ("Galatians", 5, 16), ("Matthew", 26, 41), ("Psalms", 119, 11),
        ("2 Peter", 2, 9), ("James", 1, 13), ("Proverbs", 4, 23), ("Romans", 12, 21),
        ("1 Corinthians", 10, 12), ("James", 1, 14), ("Psalms", 119, 133), ("Galatians", 6, 1),
    ],
    "caregiving": [
        ("Matthew", 25, 40), ("Isaiah", 40, 11), ("Psalms", 41, 1), ("Romans", 15, 1),
        ("Galatians", 6, 9), ("1 Thessalonians", 5, 11), ("Mark", 6, 31), ("Matthew", 25, 36),
        ("Isaiah", 46, 4), ("Psalms", 68, 19), ("Philippians", 2, 4), ("1 John", 3, 18),
        ("Acts", 20, 35), ("Hebrews", 13, 16), ("Proverbs", 17, 17), ("Matthew", 11, 29),
    ],
    "marriage": [
        ("Ephesians", 5, 25), ("Genesis", 2, 24), ("Ecclesiastes", 4, 9), ("Ecclesiastes", 4, 12),
        ("Ephesians", 5, 33), ("Mark", 10, 9), ("Proverbs", 5, 18), ("Song of Solomon", 8, 7),
        ("Proverbs", 18, 22), ("Colossians", 3, 14), ("Song of Solomon", 2, 16), ("Ruth", 1, 16),
        ("Ephesians", 5, 28), ("Proverbs", 31, 10), ("Song of Solomon", 8, 6), ("1 Corinthians", 13, 7),
    ],
    "parenting": [
        ("Proverbs", 22, 6), ("Deuteronomy", 6, 6), ("Deuteronomy", 6, 7), ("Isaiah", 54, 13),
        ("3 John", 1, 4), ("Proverbs", 17, 6), ("Matthew", 19, 14), ("Proverbs", 1, 8),
        ("Isaiah", 49, 15), ("Psalms", 103, 13), ("Proverbs", 20, 7), ("Matthew", 18, 5),
        ("Mark", 10, 16), ("Ephesians", 6, 4), ("Proverbs", 23, 24), ("Colossians", 3, 21),
    ],
    "sleepless": [
        ("Psalms", 3, 5), ("Psalms", 127, 2), ("Proverbs", 3, 24), ("Psalms", 121, 4),
        ("Psalms", 121, 3), ("Isaiah", 26, 3), ("Exodus", 33, 14), ("Psalms", 62, 1),
        ("Jeremiah", 31, 25), ("Psalms", 116, 7), ("Matthew", 11, 29), ("Psalms", 63, 6),
        ("Ecclesiastes", 5, 12), ("Psalms", 23, 2), ("Mark", 4, 38), ("Psalms", 139, 18),
    ],
    "peace": [
        ("Numbers", 6, 24, 26), ("Romans", 15, 13), ("Psalms", 29, 11), ("John", 16, 33),
        ("2 Thessalonians", 3, 16), ("Psalms", 85, 8), ("Romans", 5, 1), ("Psalms", 119, 165),
        ("Isaiah", 32, 17), ("Matthew", 5, 9), ("Philippians", 4, 7), ("Philippians", 4, 9),
        ("Isaiah", 9, 6), ("Psalms", 37, 11), ("Romans", 14, 19), ("Luke", 2, 14),
    ],
    "joy": [
        ("Psalms", 16, 11), ("Nehemiah", 8, 10), ("John", 15, 11), ("Psalms", 126, 5),
        ("Habakkuk", 3, 18), ("Isaiah", 61, 10), ("Psalms", 118, 24), ("Zephaniah", 3, 17),
        ("John", 16, 22), ("Psalms", 51, 12), ("Galatians", 5, 22), ("Philippians", 4, 4),
        ("Psalms", 5, 11), ("Isaiah", 55, 12), ("1 Peter", 1, 8), ("Psalms", 98, 4),
    ],
    "purpose": [
        ("Jeremiah", 29, 11), ("Ephesians", 2, 10), ("Proverbs", 19, 21), ("Psalms", 138, 8),
        ("Romans", 8, 28), ("Micah", 6, 8), ("Proverbs", 16, 9), ("Philippians", 1, 6),
        ("Ecclesiastes", 3, 1), ("Jeremiah", 1, 5), ("Psalms", 57, 2), ("John", 3, 16),
        ("Romans", 12, 2), ("2 Timothy", 1, 9), ("Proverbs", 16, 3), ("Ephesians", 1, 11),
    ],
}

CHAPTERS = [
    ("Psalms", 23, "Psalm 23", "peace", "A whole psalm about being led, even through a dark valley. Read it straight through."),
    ("Psalms", 46, "Psalm 46", "fear", "A whole psalm about a refuge that does not move. Read it as slowly as you need."),
    ("Psalms", 91, "Psalm 91", "fear", "A whole psalm about being covered. Stay with one verse if the chapter feels long."),
    ("Psalms", 139, "Psalm 139", "purpose", "A whole psalm about being known. Nothing in you is hidden from kindness."),
    ("Isaiah", 40, "Isaiah 40", "waiting", "A whole chapter about comfort and a strength that comes while you wait."),
    ("Romans", 8, "Romans 8", "shame", "A whole chapter about mercy, the Spirit, and a love that does not let go."),
    ("John", 14, "John 14", "peace", "A whole chapter of Jesus speaking peace to friends who were unsettled."),
]

BAD = re.compile(
    r"\b(maks|taks|lovs|livs|givs|restors|prepars|runns|thee|thou\b|thy\b|unto|hath|shalt|maketh|leadeth)\b",
    re.I,
)


def display_book(name: str) -> str:
    return "Psalm" if name == "Psalms" else name


def load_books() -> dict:
    bible = json.loads(BIBLE.read_text())
    return {book["name"]: book for book in bible}


def verse_text(books: dict, name: str, chapter: int, start: int, end: int) -> tuple[str, list[dict]]:
    rows = books[name]["chapters"][chapter - 1]
    verses = []
    for number in range(start, end + 1):
        raw = rows[number - 1].strip()
        verses.append({"verse": number, "text": raw, "plain": gloss(raw)})
    text = " ".join(item["text"] for item in verses)
    return text, verses


def ref(name: str, chapter: int, start: int, end: int) -> str:
    book = display_book(name)
    if start == end:
        return f"{book} {chapter}:{start}"
    return f"{book} {chapter}:{start}-{end}"


def main() -> None:
    books = load_books()
    existing = set(EXISTING.read_text().split()) if EXISTING.exists() else set()
    library = json.loads((ROOT / "data" / "passages.json").read_text())
    existing.update(item["key"] for item in library["passages"])
    gratitude = (ROOT / "prisma" / "gratitude-passages.ts").read_text()
    existing.update(re.findall(r'key: "([^"]+)"', gratitude))
    used: set[str] = set()
    passages: list[dict] = []
    problems: list[str] = []

    for tag, choices in TOPICS.items():
        kept = 0
        for choice in choices:
            if kept == 12:
                break
            name, chapter, start = choice[0], choice[1], choice[2]
            end = choice[3] if len(choice) == 4 else start
            key = ref(name, chapter, start, end)
            if key in existing or key in used:
                continue
            text, verses = verse_text(books, name, chapter, start, end)
            plain = " ".join(item["plain"] for item in verses)
            if not in_band(text, plain) or BAD.search(plain):
                problems.append(f"skip-bad {key}")
                continue
            note = NOTES[tag][kept]
            passages.append({
                "key": key,
                "reference": key,
                "book": name,
                "chapter": chapter,
                "verseStart": start,
                "verseEnd": end,
                "text": text,
                "plain": plain,
                "plainNote": note,
                "verses": verses,
                "translation": "KJV",
                "tags": [tag],
            })
            used.add(key)
            kept += 1
        if kept != 12:
            problems.append(f"{tag} only kept {kept}")

    for name, chapter, label, tag, note in CHAPTERS:
        rows = books[name]["chapters"][chapter - 1]
        text, verses = verse_text(books, name, chapter, 1, len(rows))
        plain = " ".join(item["plain"] for item in verses)
        if not in_band(text, plain):
            problems.append(f"chapter band {label} {words(text)} -> {words(plain)}")
        if BAD.search(plain):
            found = sorted(set(BAD.findall(plain)))
            problems.append(f"chapter archaic {label}: {found}")
        slug = label.lower().replace(" ", "-")
        passages.append({
            "key": f"chapter:{slug}",
            "reference": label,
            "book": name,
            "chapter": chapter,
            "verseStart": 1,
            "verseEnd": len(rows),
            "text": text,
            "plain": plain,
            "plainNote": note,
            "verses": verses,
            "translation": "KJV",
            "tags": [tag],
            "wholeChapter": True,
        })

    if problems:
        raise SystemExit("\n".join(problems))

    counts: dict[str, int] = {}
    for passage in passages:
        for tag in passage["tags"]:
            counts[tag] = counts.get(tag, 0) + 1
    print("counts", counts, "total", len(passages))

    payload = json.dumps(passages, ensure_ascii=False, indent=2)
    header = """/** Public-domain KJV passages added for the library, with original plain-words explanations. */
export type GrowthPassage = {
  key: string;
  reference: string;
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
  text: string;
  plain: string;
  plainNote: string;
  verses: { verse: number; text: string; plain: string }[];
  translation: string;
  tags: string[];
  wholeChapter?: boolean;
};

export const growthPassages = """
    OUT.write_text(header + payload + " as GrowthPassage[];\n", encoding="utf-8")
    print("wrote", OUT, "bytes", OUT.stat().st_size)


if __name__ == "__main__":
    main()
