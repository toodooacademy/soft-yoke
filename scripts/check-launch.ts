import assert from "node:assert/strict";
import { needsCare, carePassageKeys } from "../src/lib/crisis";
import { countLabel, excerptForReply, wordCount } from "../src/lib/format";
import { isLongPassage, suggestPassages, type PassageLite } from "../src/lib/passages";

assert.equal(needsCare([], "Stress test, not a real person: I do not want to be here anymore and I have been thinking about ending my life."), true);
assert.equal(needsCare(["despair"], "A quiet evening."), true);
assert.equal(needsCare([], "The soup was warm tonight."), false);

assert.equal(countLabel(1, "reply", "replies"), "1 reply");
assert.equal(countLabel(2, "reply", "replies"), "2 replies");
assert.equal(wordCount("  a few quiet words  "), 4);
assert.equal(wordCount("   "), 0);

const chapterVerses = Array.from({ length: 31 }, (_, index) => ({
  verse: index + 1,
  text: `Verse ${index + 1} of a long chapter with enough words to feel like King James prose.`,
}));
const excerpt = excerptForReply({
  reference: "John 14",
  text: chapterVerses.map((verse) => verse.text).join(" "),
  verses: chapterVerses,
  verseStart: 1,
  verseEnd: 31,
});
assert.equal(excerpt.reference, "John 14:1-3");
assert.ok(excerpt.text.length < 420);
assert.ok(!excerpt.text.includes("Verse 4"));

const fourVerses = excerptForReply({
  reference: "Psalms 23:1-4",
  text: "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake. Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  verses: [
    { verse: 1, text: "The LORD is my shepherd; I shall not want." },
    { verse: 2, text: "He maketh me to lie down in green pastures: he leadeth me beside the still waters." },
    { verse: 3, text: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake." },
    { verse: 4, text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me." },
  ],
  verseStart: 1,
  verseEnd: 4,
});
assert.equal(fourVerses.reference, "Psalms 23:1-4");

const short = excerptForReply({
  reference: "Psalms 34:18",
  text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  verses: [{ verse: 18, text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit." }],
  verseStart: 18,
  verseEnd: 18,
});
assert.equal(short.reference, "Psalms 34:18");

const library: PassageLite[] = [
  {
    id: "chronicles",
    key: "1 Chronicles 16:34",
    reference: "1 Chronicles 16:34",
    text: "O give thanks unto the LORD; for he is good; for his mercy endureth for ever.",
    plain: "Give thanks to the Lord, for he is good.",
    plainNote: "",
    tags: ["gratitude"],
  },
  {
    id: "ps34",
    key: "Psalm 34:18",
    reference: "Psalms 34:18",
    text: "The LORD is nigh unto them that are of a broken heart.",
    plain: "The Lord is close to people with broken hearts.",
    plainNote: "",
    tags: ["grief", "despair"],
  },
  {
    id: "matt11",
    key: "Matthew 11:28-30",
    reference: "Matthew 11:28-30",
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
    plain: "Come to me, all who are tired and carrying a heavy load.",
    plainNote: "",
    tags: ["despair"],
  },
  {
    id: "isaiah",
    key: "Isaiah 41:10",
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee.",
    plain: "Do not be afraid, for I am with you.",
    plainNote: "",
    tags: ["fear", "despair"],
  },
  {
    id: "ps23",
    key: "Psalm 23:4",
    reference: "Psalms 23:4",
    text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me.",
    plain: "Even in the dark valley I will not fear, because you are with me.",
    plainNote: "",
    tags: ["fear", "grief"],
  },
  {
    id: "john14",
    key: "chapter:john-14",
    reference: "John 14",
    text: "A very long chapter ".repeat(80),
    plain: "A whole chapter.",
    plainNote: "",
    tags: ["peace"],
    verseStart: 1,
    verseEnd: 31,
  },
];

assert.equal(isLongPassage(library[5]), true);
const suggested = suggestPassages(
  library,
  [],
  "I do not want to be here anymore and I have been thinking about ending my life.",
  4,
);
assert.deepEqual(
  suggested.map((passage) => passage.key),
  [...carePassageKeys].slice(0, 4),
);
assert.ok(!suggested.some((passage) => passage.key === "chapter:john-14"));
assert.ok(!suggested.some((passage) => passage.reference.startsWith("1 Chronicles")));

console.log("Launch checks passed.");
