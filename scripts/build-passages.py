#!/usr/bin/env python3
"""Build data/passages.json from a public-domain KJV JSON dump."""

import json
import os
import urllib.request

SOURCE = "/tmp/en_kjv.json"
URL = "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json"
OUT = "data/passages.json"

BOOKS = {
    "Genesis": "gn",
    "Exodus": "ex",
    "Leviticus": "lv",
    "Numbers": "nm",
    "Deuteronomy": "dt",
    "Joshua": "js",
    "Judges": "jz",
    "Ruth": "rt",
    "1 Samuel": "1sm",
    "2 Samuel": "2sm",
    "1 Kings": "1rs",
    "2 Kings": "2rs",
    "1 Chronicles": "1cr",
    "2 Chronicles": "2cr",
    "Ezra": "ed",
    "Nehemiah": "ne",
    "Esther": "et",
    "Job": "jó",
    "Psalms": "sl",
    "Psalm": "sl",
    "Proverbs": "pv",
    "Ecclesiastes": "ec",
    "Song of Solomon": "ct",
    "Isaiah": "is",
    "Jeremiah": "jr",
    "Lamentations": "lm",
    "Ezekiel": "ez",
    "Daniel": "dn",
    "Hosea": "os",
    "Joel": "jl",
    "Amos": "am",
    "Obadiah": "ob",
    "Jonah": "jn",
    "Micah": "mq",
    "Nahum": "na",
    "Habakkuk": "hc",
    "Zephaniah": "sf",
    "Haggai": "ag",
    "Zechariah": "zc",
    "Malachi": "ml",
    "Matthew": "mt",
    "Mark": "mc",
    "Luke": "lc",
    "John": "jo",
    "Acts": "atos",
    "Romans": "rm",
    "1 Corinthians": "1co",
    "2 Corinthians": "2co",
    "Galatians": "gl",
    "Ephesians": "ef",
    "Philippians": "fp",
    "Colossians": "cl",
    "1 Thessalonians": "1ts",
    "2 Thessalonians": "2ts",
    "1 Timothy": "1tm",
    "2 Timothy": "2tm",
    "Titus": "tt",
    "Philemon": "fm",
    "Hebrews": "hb",
    "James": "tg",
    "1 Peter": "1pe",
    "2 Peter": "2pe",
    "1 John": "1jo",
    "2 John": "2jo",
    "3 John": "3jo",
    "Jude": "jd",
    "Revelation": "ap",
}

# At least 10 passages per situation. A passage may comfort more than one.
CATALOG = [
    ("Psalm 34:18", ["grief", "despair", "loneliness"]),
    ("Psalm 147:3", ["grief", "health"]),
    ("Matthew 5:4", ["grief", "despair"]),
    ("Revelation 21:4", ["grief", "health"]),
    ("Psalm 30:5", ["grief", "despair"]),
    ("John 11:35", ["grief"]),
    ("Psalm 56:8", ["grief", "loneliness"]),
    ("2 Corinthians 1:3-4", ["grief", "despair", "relationships"]),
    ("Psalm 23:4", ["grief", "anxiety", "despair"]),
    ("Isaiah 61:1-3", ["grief", "addiction", "despair"]),
    ("Lamentations 3:31-33", ["grief", "faith-doubts"]),
    ("Psalm 46:1", ["grief", "anxiety"]),
    ("Psalm 23:1-4", ["grief", "despair", "anxiety", "loneliness"]),
    ("John 14:1-3", ["grief", "anxiety", "faith-doubts"]),
    ("Philippians 4:6-7", ["anxiety", "faith-doubts"]),
    ("Matthew 6:34", ["anxiety", "work"]),
    ("1 Peter 5:7", ["anxiety"]),
    ("Isaiah 41:10", ["anxiety", "loneliness", "despair"]),
    ("John 14:27", ["anxiety", "faith-doubts"]),
    ("Psalm 94:19", ["anxiety", "grief"]),
    ("Psalm 55:22", ["anxiety", "work"]),
    ("Matthew 11:28-30", ["anxiety", "work", "despair", "health"]),
    ("Joshua 1:9", ["anxiety", "work"]),
    ("Isaiah 26:3", ["anxiety", "faith-doubts"]),
    ("Psalm 46:10", ["anxiety"]),
    ("2 Timothy 1:7", ["anxiety", "faith-doubts"]),
    ("Psalm 4:8", ["anxiety", "health"]),
    ("Luke 12:25-26", ["anxiety", "finances"]),
    ("Joshua 24:15", ["family"]),
    ("Ruth 1:16-17", ["family", "relationships"]),
    ("Ephesians 6:1-4", ["family"]),
    ("Colossians 3:13", ["family", "relationships"]),
    ("Psalm 127:3", ["family"]),
    ("Proverbs 17:17", ["family", "relationships", "loneliness"]),
    ("Ephesians 4:32", ["family", "relationships"]),
    ("Colossians 3:20-21", ["family"]),
    ("Proverbs 15:1", ["family", "relationships", "work"]),
    ("Genesis 50:20", ["family", "faith-doubts"]),
    ("Psalm 133:1", ["family", "relationships"]),
    ("Proverbs 22:6", ["family"]),
    ("Malachi 4:6", ["family"]),
    ("1 John 4:11", ["family", "relationships"]),
    ("Jeremiah 30:17", ["health"]),
    ("Psalm 103:1-3", ["health", "faith-doubts"]),
    ("James 5:14-15", ["health"]),
    ("3 John 1:2", ["health"]),
    ("Psalm 41:3", ["health"]),
    ("Jeremiah 17:14", ["health", "addiction"]),
    ("Psalm 73:26", ["health", "faith-doubts", "despair"]),
    ("Exodus 15:26", ["health"]),
    ("2 Corinthians 12:9-10", ["health", "faith-doubts", "work"]),
    ("Matthew 4:23", ["health"]),
    ("Isaiah 53:4-5", ["health", "grief"]),
    ("Psalm 30:2", ["health"]),
    ("Jeremiah 33:6", ["health", "faith-doubts"]),
    ("Deuteronomy 31:8", ["loneliness", "anxiety", "despair"]),
    ("Psalm 68:5-6", ["loneliness", "family"]),
    ("Matthew 28:20", ["loneliness", "faith-doubts"]),
    ("Hebrews 13:5", ["loneliness", "finances"]),
    ("John 14:18", ["loneliness"]),
    ("Psalm 27:10", ["loneliness", "family"]),
    ("Genesis 28:15", ["loneliness", "anxiety"]),
    ("Psalm 139:7-10", ["loneliness", "faith-doubts"]),
    ("Romans 8:38-39", ["loneliness", "despair", "faith-doubts"]),
    ("Isaiah 43:1-2", ["loneliness", "despair", "anxiety"]),
    ("Psalm 25:16-17", ["loneliness", "grief"]),
    ("2 Timothy 4:16-17", ["loneliness"]),
    ("Psalm 142:1-3", ["loneliness", "despair"]),
    ("Philippians 4:19", ["finances", "anxiety"]),
    ("Matthew 6:31-33", ["finances", "anxiety"]),
    ("Proverbs 3:9-10", ["finances"]),
    ("Psalm 37:25", ["finances", "family"]),
    ("2 Corinthians 9:8", ["finances"]),
    ("Psalm 23:1", ["finances", "anxiety", "despair"]),
    ("Luke 12:22-24", ["finances", "anxiety"]),
    ("Proverbs 11:24-25", ["finances", "relationships"]),
    ("Deuteronomy 8:18", ["finances", "work"]),
    ("Matthew 6:25-26", ["finances", "anxiety"]),
    ("Psalm 34:10", ["finances", "faith-doubts"]),
    ("Proverbs 30:8-9", ["finances"]),
    ("1 Timothy 6:6-8", ["finances", "work"]),
    ("Mark 9:24", ["faith-doubts"]),
    ("John 20:27-29", ["faith-doubts"]),
    ("Psalm 42:5", ["faith-doubts", "despair"]),
    ("Psalm 13:1-2", ["faith-doubts", "despair"]),
    ("Psalm 13:5-6", ["faith-doubts", "grief"]),
    ("Isaiah 50:10", ["faith-doubts", "anxiety"]),
    ("2 Timothy 2:13", ["faith-doubts"]),
    ("Romans 10:17", ["faith-doubts"]),
    ("Hebrews 11:1", ["faith-doubts"]),
    ("Matthew 14:31", ["faith-doubts", "anxiety"]),
    ("John 6:67-69", ["faith-doubts"]),
    ("Jude 1:22", ["faith-doubts", "relationships"]),
    ("1 Kings 19:11-12", ["faith-doubts", "despair"]),
    ("Psalm 77:7-9", ["faith-doubts", "despair"]),
    ("Psalm 77:10-12", ["faith-doubts", "grief"]),
    ("1 Corinthians 10:13", ["addiction", "anxiety"]),
    ("John 8:36", ["addiction"]),
    ("Romans 6:14", ["addiction"]),
    ("Galatians 5:1", ["addiction"]),
    ("2 Corinthians 5:17", ["addiction", "faith-doubts"]),
    ("Psalm 107:13-14", ["addiction", "despair"]),
    ("Romans 12:1-2", ["addiction", "faith-doubts"]),
    ("James 4:7-8", ["addiction", "faith-doubts"]),
    ("1 John 1:9", ["addiction", "faith-doubts"]),
    ("Titus 2:11-12", ["addiction"]),
    ("Psalm 40:1-3", ["addiction", "despair", "grief"]),
    ("Romans 8:1-2", ["addiction", "faith-doubts", "despair"]),
    ("Isaiah 43:18-19", ["addiction", "grief", "faith-doubts"]),
    ("1 Corinthians 13:4-7", ["relationships", "family"]),
    ("Colossians 3:12-14", ["relationships", "family"]),
    ("Ephesians 4:2-3", ["relationships", "family"]),
    ("Romans 12:18", ["relationships", "family", "work"]),
    ("1 Peter 4:8", ["relationships", "family"]),
    ("John 13:34-35", ["relationships"]),
    ("1 John 4:7", ["relationships", "family"]),
    ("Matthew 5:9", ["relationships", "family", "work"]),
    ("Galatians 6:2", ["relationships", "grief"]),
    ("Ephesians 4:31-32", ["relationships", "family"]),
    ("Romans 12:10", ["relationships", "family"]),
    ("Proverbs 27:17", ["relationships", "work"]),
    ("1 Peter 3:8", ["relationships", "family"]),
    ("Colossians 3:23-24", ["work"]),
    ("Psalm 90:17", ["work"]),
    ("Proverbs 16:3", ["work", "anxiety"]),
    ("Ecclesiastes 9:10", ["work"]),
    ("Genesis 2:15", ["work"]),
    ("Isaiah 40:29-31", ["work", "health", "anxiety"]),
    ("Psalm 128:2", ["work", "family", "finances"]),
    ("1 Corinthians 15:58", ["work", "faith-doubts"]),
    ("Proverbs 12:11", ["work", "finances"]),
    ("Ecclesiastes 3:12-13", ["work", "finances"]),
    ("Jeremiah 31:25", ["work", "health", "despair"]),
    ("Proverbs 3:5-6", ["work", "faith-doubts", "anxiety"]),
    ("Matthew 11:28", ["work", "anxiety", "despair"]),
    ("Psalm 42:11", ["despair", "faith-doubts", "anxiety"]),
    ("1 Kings 19:5-7", ["despair", "health"]),
    ("Psalm 139:14", ["despair", "loneliness"]),
    ("Lamentations 3:21-23", ["despair", "grief", "faith-doubts"]),
    ("Zephaniah 3:17", ["despair", "loneliness", "anxiety"]),
    ("John 10:10", ["despair", "faith-doubts"]),
    ("Psalm 18:6", ["despair", "loneliness"]),
    ("Nahum 1:7", ["despair", "anxiety", "grief"]),
    ("Matthew 10:29-31", ["despair", "anxiety", "loneliness"]),
    ("Psalm 31:24", ["despair", "anxiety", "work"]),
    ("Isaiah 40:11", ["despair", "grief", "loneliness"]),
    ("Romans 15:13", ["despair", "faith-doubts", "anxiety"]),
]

NAMES = sorted(BOOKS, key=len, reverse=True)


def ensure_source():
    if os.path.exists(SOURCE) and os.path.getsize(SOURCE) > 1000:
        return
    urllib.request.urlretrieve(URL, SOURCE)


def parse(reference: str):
    for name in NAMES:
        prefix = name + " "
        if reference.startswith(prefix):
            rest = reference[len(prefix) :]
            chapter, verses = rest.split(":")
            if "-" in verses:
                start, end = verses.split("-")
            else:
                start = end = verses
            return name, BOOKS[name], int(chapter), int(start), int(end)
    raise ValueError(reference)


def main():
    ensure_source()
    with open(SOURCE, encoding="utf-8") as handle:
        bible = json.load(handle)
    by_abbrev = {book["abbrev"]: book for book in bible}
    passages = []
    for key, tags in CATALOG:
        name, abbrev, chapter, start, end = parse(key)
        book = by_abbrev[abbrev]
        chapter_verses = book["chapters"][chapter - 1]
        verses = []
        for number in range(start, end + 1):
            text = " ".join(chapter_verses[number - 1].split())
            verses.append({"verse": number, "text": text})
        reference = f"{book['name']} {chapter}:{start}" if start == end else f"{book['name']} {chapter}:{start}-{end}"
        passages.append(
            {
                "key": key,
                "reference": reference,
                "book": book["name"],
                "chapter": chapter,
                "verseStart": start,
                "verseEnd": end,
                "text": " ".join(verse["text"] for verse in verses),
                "verses": verses,
                "translation": "KJV",
                "tags": tags,
            }
        )
    counts = {}
    for passage in passages:
        for tag in passage["tags"]:
            counts[tag] = counts.get(tag, 0) + 1
    short = {tag: count for tag, count in counts.items() if count < 10}
    if short:
        raise SystemExit(f"tags under 10 passages: {short}")
    os.makedirs("data", exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as handle:
        json.dump(
            {
                "translation": "KJV",
                "translationNote": "King James Version, public domain.",
                "source": "Public-domain KJV text (thiagobodruk/bible JSON).",
                "counts": counts,
                "passages": passages,
            },
            handle,
            ensure_ascii=False,
            indent=2,
        )
    print(counts)
    print(f"wrote {len(passages)} passages")


if __name__ == "__main__":
    main()
