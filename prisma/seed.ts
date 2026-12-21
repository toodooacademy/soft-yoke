import { readFileSync } from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { tags } from "../src/config/tags";
import { placeByCountry } from "../src/config/places";
import { deriveGraph, notifySupporters } from "../src/lib/community";
import { currentPeriod, dayKey, previousPeriod } from "../src/lib/periods";
import { gratitudePassages } from "./gratitude-passages";
import { growthPassages } from "./growth-passages";
import { readingPlans } from "../src/config/plans";
import { helplines } from "../src/config/helplines";
import { calmTracks } from "../src/lib/calm-music";
import { CELL_PRECISION, encodeGeohash } from "../src/lib/geohash";
import { clearExampleCommunity } from "../scripts/clear-seed";
import { ensureCaretaker } from "../scripts/make-caretaker";

type PassageFile = {
  passages: Array<{
    key: string;
    reference: string;
    book: string;
    chapter: number;
    verseStart: number;
    verseEnd: number;
    text: string;
    plain: string;
    plainNote?: string;
    verses: { verse: number; text: string; plain?: string }[];
    translation: string;
    tags: string[];
  }>;
};

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function assertPlainWords(passages: PassageFile["passages"]) {
  const seen = new Set<string>();
  const missing: string[] = [];
  const uneven: string[] = [];
  for (const passage of passages) {
    if (seen.has(passage.key)) throw new Error(`Duplicate passage key ${passage.key}`);
    seen.add(passage.key);
    if (!passage.plain?.trim()) {
      missing.push(passage.key);
      continue;
    }
    const source = wordCount(passage.text);
    const plain = wordCount(passage.plain);
    const min = source <= 8 ? Math.max(1, source - 4) : Math.round(source * 0.6);
    const max = source <= 8 ? source + 14 : Math.round(source * 1.55);
    if (plain < min || plain > max) uneven.push(`${passage.key} (${source} -> ${plain})`);
  }
  if (passages.length < 166) {
    throw new Error(`Expected at least 166 passages, found ${passages.length}`);
  }
  const shelf = ["fear", "anger", "shame", "waiting", "temptation", "caregiving", "marriage", "parenting", "sleepless", "peace", "joy", "purpose"];
  for (const slug of shelf) {
    const count = passages.filter((passage) => passage.tags.includes(slug)).length;
    if (count < 10 || count > 15) {
      throw new Error(`${slug} has ${count} passages; expected 10 to 15`);
    }
  }
  for (const key of ["chapter:psalm-23", "chapter:psalm-46", "chapter:psalm-91", "chapter:psalm-139", "chapter:isaiah-40", "chapter:romans-8", "chapter:john-14"]) {
    if (!seen.has(key)) throw new Error(`Missing whole chapter ${key}`);
  }
  for (const plan of readingPlans) {
    for (const day of plan.days) {
      if (!seen.has(day.passageKey)) throw new Error(`Plan ${plan.slug} is missing ${day.passageKey}`);
    }
  }
  if (missing.length) throw new Error(`Passages missing plain words: ${missing.join(", ")}`);
  if (uneven.length) {
    throw new Error(`Plain words are not about the same length as the King James text: ${uneven.join(", ")}`);
  }
}

const people = [
  { key: "kevin", displayName: "Kevin", alias: "Kept Light", country: "Nigeria", admin: true },
  { key: "amara", displayName: "Amara", alias: "Quiet Harbor", country: "Ghana" },
  // Nearby with Amara, so their public region matches hers and is not "from far away".
  { key: "jonah", displayName: "Jonah", alias: "Still Water", country: "Ghana" },
  { key: "priya", displayName: "Priya", alias: "Kind Willow", country: "Ghana" },
  { key: "elena", displayName: "Elena", alias: "Open Window", country: "Spain" },
  { key: "samuel", displayName: "Samuel", alias: "Steady Ember", country: "Ghana" },
  { key: "mei", displayName: "Mei", alias: "Soft Lantern", country: "Ghana" },
  { key: "david", displayName: "David", alias: "Little River", country: "Kenya" },
  { key: "ruth", displayName: "Ruth", alias: "Warm Hearth", country: "United Kingdom" },
  { key: "luca", displayName: "Luca", alias: "Patient Cedar", country: "Italy" },
  { key: "hannah", displayName: "Hannah", alias: "Clear Morning", country: "Ghana" },
  { key: "noah", displayName: "Noah", alias: "Gentle Hill", country: "Brazil" },
  { key: "leila", displayName: "Leila", alias: "Quiet Olive", country: "South Africa" },
  { key: "mateo", displayName: "Mateo", alias: "Open Field", country: "Mexico" },
  { key: "hana", displayName: "Hana", alias: "Still Shore", country: "Japan" },
  { key: "felix", displayName: "Felix", alias: "Kind Lantern", country: "Germany" },
  { key: "aisha", displayName: "Aisha", alias: "Soft Rain", country: "Philippines" },
  { key: "isaac", displayName: "Isaac", alias: "Near Window", country: "New Zealand" },
];

function hoursAgo(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000);
}

async function clearAll() {
  await prisma.block.deleteMany();
  await prisma.prayer.deleteMany();
  await prisma.moodCheck.deleteMany();
  await prisma.readingProgress.deleteMany();
  await prisma.groupPlan.deleteMany();
  await prisma.journalEntry.deleteMany();
  await prisma.savedPassage.deleteMany();
  await prisma.resetCode.deleteMany();
  await prisma.sessionMessage.deleteMany();
  await prisma.sessionParticipant.deleteMany();
  await prisma.sessionInvite.deleteMany();
  await prisma.listeningSession.deleteMany();
  await prisma.groupMessage.deleteMany();
  await prisma.checkIn.deleteMany();
  await prisma.accountabilityPair.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.groupMember.deleteMany();
  await prisma.supportGroup.deleteMany();
  await prisma.appreciation.deleteMany();
  await prisma.reaction.deleteMany();
  await prisma.report.deleteMany();
  await prisma.reply.deleteMany();
  await prisma.postTag.deleteMany();
  await prisma.post.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.interaction.deleteMany();
  await prisma.supportSkill.deleteMany();
  await prisma.passageTag.deleteMany();
  await prisma.passage.deleteMany();
  await prisma.user.deleteMany();
  await prisma.tag.deleteMany();
}

async function seedLibrary(passages: PassageFile["passages"]) {
  for (const tag of tags) {
    await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: { label: tag.label, description: tag.description, sensitive: tag.sensitive },
      create: { ...tag, isSeed: true },
    });
  }
  for (const passage of passages) {
    const data = {
      reference: passage.reference,
      book: passage.book,
      chapter: passage.chapter,
      verseStart: passage.verseStart,
      verseEnd: passage.verseEnd,
      text: passage.text,
      plainText: passage.plain,
      plainNote: passage.plainNote ?? "",
      versesJson: JSON.stringify(passage.verses),
      translation: passage.translation,
    };
    const existing = await prisma.passage.findUnique({ where: { key: passage.key }, select: { id: true } });
    if (existing) {
      await prisma.passage.update({ where: { id: existing.id }, data });
      await prisma.passageTag.deleteMany({ where: { passageId: existing.id } });
      if (passage.tags.length) {
        await prisma.passageTag.createMany({
          data: passage.tags.map((tagSlug) => ({ passageId: existing.id, tagSlug, isSeed: true })),
        });
      }
    } else {
      await prisma.passage.create({
        data: {
          key: passage.key,
          ...data,
          isSeed: true,
          tags: { create: passage.tags.map((tagSlug) => ({ tagSlug, isSeed: true })) },
        },
      });
    }
  }
}

async function main() {
  const file = JSON.parse(readFileSync(path.join(process.cwd(), "data/passages.json"), "utf8")) as PassageFile;
  const passages: PassageFile["passages"] = [
    ...file.passages,
    ...gratitudePassages.map((passage) => ({
      ...passage,
      verses: [...passage.verses],
      tags: [...passage.tags],
      plainNote: "plainNote" in passage ? passage.plainNote : undefined,
    })),
    ...growthPassages.map((passage) => ({
      key: passage.key,
      reference: passage.reference,
      book: passage.book,
      chapter: passage.chapter,
      verseStart: passage.verseStart,
      verseEnd: passage.verseEnd,
      text: passage.text,
      plain: passage.plain,
      plainNote: passage.plainNote,
      verses: passage.verses.map((verse) => ({ verse: verse.verse, text: verse.text, plain: verse.plain })),
      translation: passage.translation,
      tags: [...passage.tags],
    })),
  ];
  assertPlainWords(passages);

  if (process.env.SEED_DEMO !== "true") {
    await clearExampleCommunity();
    await seedLibrary(passages);
    await ensureCaretaker();
    const [peopleCount, noteCount, circleCount, roomCount, passageCount] = await Promise.all([
      prisma.user.count(),
      prisma.post.count(),
      prisma.supportGroup.count(),
      prisma.listeningSession.count(),
      prisma.passage.count(),
    ]);
    console.log(`Library ready: ${passageCount} passages with plain words. No example people were added.`);
    console.log(`Also ready: ${tags.length} topics, ${readingPlans.length} reading plans, ${calmTracks.length} music tracks, ${helplines.length} crisis lines.`);
    console.log(`Room now: ${peopleCount} people, ${noteCount} notes, ${circleCount} circles, ${roomCount} listening rooms.`);
    return;
  }

  await clearAll();
  await seedLibrary(passages);
  const passageRows = await prisma.passage.findMany();
  const passageId = new Map(passageRows.map((passage) => [passage.key, passage.id]));
  const pid = (key: string) => {
    const id = passageId.get(key);
    if (!id) throw new Error(`Missing passage ${key}`);
    return id;
  };

  const passwordHash = await bcrypt.hash("demo1234", 10);
  const userId = new Map<string, string>();
  for (const person of people) {
    const place = placeByCountry(person.country);
    if (!place) throw new Error(person.country);
    const user = await prisma.user.create({
      data: {
        email: `${person.key}@softyoke.app`,
        passwordHash,
        displayName: person.displayName,
        alias: person.alias,
        avatarSeed: person.alias,
        country: place.country,
        countryCode: place.countryCode,
        region: place.region,
        timezone: place.timezone,
        shareRealName: false,
        isAdmin: Boolean(person.admin),
      },
    });
    userId.set(person.key, user.id);
  }
  const uid = (key: string) => {
    const id = userId.get(key);
    if (!id) throw new Error(`Missing user ${key}`);
    return id;
  };

  const areaCells: Record<string, string> = {
    torrance: encodeGeohash(33.8358, -118.3406, CELL_PRECISION),
    redondo: encodeGeohash(33.8492, -118.3884, CELL_PRECISION),
    gardena: encodeGeohash(33.8884, -118.3089, CELL_PRECISION),
    hawthorne: encodeGeohash(33.9164, -118.3526, CELL_PRECISION),
    carson: encodeGeohash(33.8314, -118.282, CELL_PRECISION),
    segundo: encodeGeohash(33.9192, -118.4165, CELL_PRECISION),
    madrid: encodeGeohash(40.4168, -3.7038, CELL_PRECISION),
    nairobi: encodeGeohash(-1.2921, 36.8219, CELL_PRECISION),
    tokyo: encodeGeohash(35.6762, 139.6503, CELL_PRECISION),
    saopaulo: encodeGeohash(-23.5558, -46.6396, CELL_PRECISION),
    london: encodeGeohash(51.5074, -0.1278, CELL_PRECISION),
    johannesburg: encodeGeohash(-26.2041, 28.0473, CELL_PRECISION),
    accra: encodeGeohash(5.6037, -0.187, CELL_PRECISION),
  };
  const personArea: Record<string, string> = {
    amara: areaCells.torrance,
    jonah: areaCells.redondo,
    priya: areaCells.gardena,
    samuel: areaCells.hawthorne,
    mei: areaCells.carson,
    hannah: areaCells.segundo,
    elena: areaCells.madrid,
    david: areaCells.nairobi,
    hana: areaCells.tokyo,
    noah: areaCells.saopaulo,
    ruth: areaCells.london,
    leila: areaCells.johannesburg,
    kevin: areaCells.accra,
  };
  const recoveryHash = await bcrypt.hash("harbor", 10);
  for (const [key, areaCell] of Object.entries(personArea)) {
    await prisma.user.update({
      where: { id: uid(key) },
      data: {
        areaCell,
        locationEnabled: true,
        nearbyRadiusMiles: 10,
        securityQuestion: "rest",
        securityAnswerHash: recoveryHash,
      },
    });
  }
  await prisma.user.updateMany({
    data: { securityQuestion: "rest", securityAnswerHash: recoveryHash },
  });

  type SeedPost = {
    key: string;
    author: string;
    hours: number;
    tags: string[];
    summary: string;
    details: string;
    cell?: string;
  };

  const postInput: SeedPost[] = [
    { key: "first-sit", author: "samuel", hours: 0.15, tags: ["anxiety"], cell: "hawthorne", summary: "I am not asking for a fix. I wanted the quiet of knowing someone might sit with this.", details: "The day was loud in a small way. I am setting it down here. If you have nothing to say, that is all right too." },
    { key: "strand", author: "jonah", hours: 1, tags: ["anxiety"], cell: "redondo", summary: "I walked until my hands loosened. Ten minutes, then I came back inside.", details: "Nothing was solved. The air was enough for a little while. If a short walk is the whole of your courage today, I am counting that with you." },
    { key: "wide-sky", author: "amara", hours: 1.4, tags: ["loneliness"], cell: "torrance", summary: "I wanted a note that could sit near other people without saying where I am.", details: "The sky is wide and the day was ordinary. If you are carrying something quietly, you can set it down here. I do not need the name of your street. I am glad you are here." },
    { key: "warm-evening", author: "priya", hours: 2, tags: ["loneliness", "family"], cell: "gardena", summary: "The evening is warm and I still miss the people who know my voice. Both can be true.", details: "I am not asking anyone to name the place. I wanted company that does not need the map. If you are far from your family tonight, I am sitting with that too." },
    { key: "parking-lot", author: "hannah", hours: 2.6, tags: ["family"], cell: "segundo", summary: "I called my sister from a parking lot. I did not have a speech, and she stayed on the line.", details: "We did not fix the family. She stayed. I want to remember the staying more than the problem." },
    { key: "car-prayer", author: "samuel", hours: 3.2, tags: ["faith-doubts"], cell: "hawthorne", summary: "I sat in the car after work and prayed before I went inside. It was a short, tired prayer.", details: "I do not have a speech. I had a minute with the engine off. If your prayers have been small and parked somewhere ordinary, you can put them here." },
    { key: "the-door", author: "mei", hours: 3.8, tags: ["gratitude"], cell: "carson", summary: "A stranger held the door and did not need my story. I am writing that small mercy down.", details: "I almost walked past it. I am letting it count. Thank you is the whole note." },
    { key: "outside", author: "jonah", hours: 0.4, tags: ["anxiety"], summary: "I went outside for ten minutes. That is the whole story, and I wanted to tell someone.", details: "I did not fix the day. I just stood on the step until my hands warmed up. If you have done a small thing like that, I would like to know I am not the only one." },
    { key: "soup", author: "amara", hours: 8, tags: ["grief"], cell: "torrance", summary: "A neighbor brought soup and did not ask me to be cheerful. I cried in the kitchen, and it helped.", details: "She did not say that my mother would want me to be strong. She put the pot down and stayed while the kettle boiled. I am writing it here so I remember that quiet company counts." },
    { key: "praise", author: "mei", hours: 20, tags: ["work"], summary: "Someone praised my output today and I felt very little. I think I have been away from my own life.", details: "The work is finished and I am not in it. I do not need advice about productivity. I would like to hear if anyone else has come back to themselves slowly." },
    { key: "despair", author: "noah", hours: 30, tags: ["despair", "loneliness"], cell: "saopaulo", summary: "I need to say this somewhere safe. I have been thinking about self-harm, and those thoughts scare me. I am still here tonight.", details: "I am not asking anyone to rescue me. I wanted the words outside of my own head. I have a friend I can call, and I am going to. If you pray, you can pray. Please do not tell me to look on the bright side." },
    { key: "welcome", author: "kevin", hours: 40, tags: ["loneliness"], cell: "accra", summary: "If you are new, you can sit with a reading even if you do not feel ready to write. Nothing here is in a hurry.", details: "This room is for people in many time zones. You may use a quiet name. You may leave when you need to. A caretaker reads reports, and the rest of us simply sit with one another." },
    { key: "room", author: "priya", hours: 50, tags: ["family"], summary: "I am writing under my quiet name because people who know my family may be here. I need them, and I need a little room.", details: "Love is not the problem. The talking is. I am practicing one honest sentence a day. Tonight the sentence is: I am tired of being the peacemaker." },
    { key: "day46", author: "luca", hours: 54, tags: ["addiction", "loneliness"], summary: "Day 46. I am glad, and I am also uneasy about how quiet the evenings are.", details: "The craving is not shouting today. The quiet is. If you are counting days too, you do not have to tell me the number. It helps to know the evening is shared." },
    { key: "table", author: "hannah", hours: 72, tags: ["relationships", "grief"], summary: "We were kind to each other, and it still ended. I do not know what to do with the empty side of the table.", details: "I keep cooking for two and putting the second plate back. I am not ready for a lesson about closure. I am ready for someone to say they have stood in a kitchen like this." },
    { key: "bills", author: "david", hours: 96, tags: ["finances", "faith-doubts"], cell: "nairobi", summary: "The month runs out before the bills do. I feel small asking God about money.", details: "I am working. It is still not enough this month. I do not want a speech about bootstraps. I want to know I am not faithless for being afraid of the envelope." },
    { key: "tests", author: "ruth", hours: 110, tags: ["health", "anxiety"], cell: "london", summary: "The tests are not finished, and my mind finishes them in the worst way. I would like company while I wait.", details: "Results come next week. I can still make tea. I can still hear a psalm. If you have waited on news about a body, you can sit here without explaining the chart." },
    { key: "closed", author: "samuel", hours: 120, tags: ["faith-doubts"], summary: "I still sit down to pray, and some days it feels like I am speaking into a closed room.", details: "I have not told my church. I am not leaving. I am just honest that the silence has been long. If your prayers have sounded like this, I would like the company." },
    { key: "finished", author: "mei", hours: 130, tags: ["work", "anxiety"], summary: "I do the work well, and I cannot remember the last evening I was actually finished.", details: "The list grows back overnight. I am looking for a way to stop that does not feel like failure. A verse about rest would be welcome. A lecture would not." },
    { key: "radio", author: "elena", hours: 144, tags: ["loneliness"], cell: "madrid", summary: "I moved for work and I eat dinner with the radio on so the room does not feel empty.", details: "The city is beautiful and I do not know anyone in it yet. If you live far from your people, I am somewhere in Europe with a bowl and a radio. You can be far away and still be here." },
    { key: "leaving", author: "priya", hours: 156, tags: ["family", "relationships"], summary: "My parents and I love each other and still cannot talk without someone leaving the room.", details: "No one is the villain. We are just loud with fear. I am trying to stay in the room for ten more minutes. That is my whole plan this week." },
    { key: "chest", author: "jonah", hours: 168, tags: ["anxiety"], summary: "My chest gets tight before ordinary things, like answering a message. I am tired of feeling behind my own life.", details: "I am safe. I am also exhausted by how large the small things have become. If you know this tightness, you do not have to fix mine. You can say you know it." },
    { key: "cup", author: "amara", hours: 190, tags: ["grief", "family"], summary: "I keep setting a cup out for my mother before I remember. The mornings in the house are very quiet.", details: "She died in the spring. People have been kind and also quick to move on. I am not moved on. I set the cup, I pour it out, and I sit down again. If you have lost someone, you can tell me their name or tell me nothing. Both are welcome." },
    { key: "recipe", author: "leila", hours: 14, tags: ["grief"], cell: "johannesburg", summary: "I found her handwriting on a recipe card and sat on the floor with it.", details: "The card is stained and ordinary. I did not do anything useful with the afternoon. I am writing so the handwriting is not only mine to hold." },
    { key: "bus", author: "mateo", hours: 18, tags: ["anxiety"], summary: "The bus was crowded and my hands would not unclench. I got off one stop early and walked.", details: "Nothing was wrong with the bus. My body decided otherwise. The walk was ten minutes. I am counting that as enough for today." },
    { key: "proud", author: "hana", hours: 26, tags: ["family"], summary: "My father is proud of me in a way that does not leave room for the truth. I am practicing a smaller honesty.", details: "I love him. I also leave out the parts of my week that would worry him. Tonight the smaller honesty is: I am tired, and I do not have a plan that would impress him." },
    { key: "ordinary-pain", author: "felix", hours: 36, tags: ["health"], summary: "The pain is ordinary now, which is its own sadness. I am not looking for a cure in the comments.", details: "I can still work a short day. I can still sit with a psalm. If you live in a body that asks for more than you planned, you can sit here without explaining the chart." },
    { key: "nightshift", author: "aisha", hours: 42, tags: ["loneliness"], summary: "Night shift ended and the sun was up and I had no one to tell about the quiet hours.", details: "The ward was calm. I wanted one person to know I had made it to morning. If you are ending a shift somewhere else in the world, I am glad you are here." },
    { key: "envelope", author: "isaac", hours: 48, tags: ["finances"], summary: "I paid the smaller bill and left the larger one on the table. I am still a person who tries.", details: "I am not asking for a plan. I wanted to say the sentence somewhere that will not shame me for it. Next week I will look at the large one again." },
    { key: "could-not-sing", author: "leila", hours: 60, tags: ["faith-doubts"], summary: "I went to the service and could not sing. I stayed anyway. That felt like the most honest thing.", details: "I do not think I have left. I also could not make the words come out. Sitting in the back still counted, I hope." },
    { key: "day12", author: "mateo", hours: 66, tags: ["addiction"], summary: "I told someone the truth before the evening got clever. Day 12. I am not making a speech about it.", details: "The evening is the hard part. I made tea and stayed in the kitchen where my phone was not the only voice. If you are on a small number of days, you do not have to report it. I am just here too." },
    { key: "sister-called", author: "hana", hours: 9, tags: ["gratitude", "family"], summary: "A prayer I had stopped expecting was answered in a small way: my sister called first.", details: "We have been careful with each other for a year. She asked how I really was, and I answered. I want to thank God without turning it into a performance." },
    { key: "better-scan", author: "felix", hours: 22, tags: ["gratitude", "health"], summary: "The scan was better than we braced for. I do not know how to hold good news without being afraid of it.", details: "I am grateful. I am also still tired from the bracing. Both can be in the same afternoon. If you have had news that was kinder than you rehearsed, I would like the company." },
    { key: "plant", author: "aisha", hours: 80, tags: ["grief"], summary: "People say time will help. Today I only managed to water the plant she gave me.", details: "That was the task. The rest of the day can be quiet. I do not need a timeline. I need the plant to still be alive, and it is." },
    { key: "the-email", author: "isaac", hours: 88, tags: ["anxiety", "work"], summary: "I wrote the email, then deleted it, then wrote it again. Sending it counted as the whole victory.", details: "It was a normal email. My chest did not treat it as normal. I sent it before lunch. I am going to leave it there and not reread it tonight." },
    { key: "no-door", author: "leila", hours: 100, tags: ["family"], summary: "We ate together and nobody slammed a door. I am writing it down so I remember the ordinary peace.", details: "It was rice and a short conversation about the weather. I am not saying the house is mended. I am saying this meal was kind, and I noticed." },
    { key: "uncle", author: "mateo", hours: 112, tags: ["health", "family"], summary: "I am caring for my uncle and I am tired in my bones. I love him. Both are true.", details: "The neighbors have been kind. I am still the one who knows the medicine times. If you care for someone and love them and are exhausted, you can say so here without choosing one feeling." },
    { key: "other-lights", author: "hana", hours: 128, tags: ["loneliness"], cell: "tokyo", summary: "I can see other apartments from my window. The lights are on and I still feel outside of all of them.", details: "This is not an emergency. It is a long evening. I made soup. If your window looks at other people’s lights too, you are welcome in this note." },
    { key: "coffee", author: "felix", hours: 140, tags: ["finances", "gratitude"], summary: "A friend paid for coffee and did not make it a lesson. I am letting that kindness stand.", details: "I almost refused. I am glad I did not. Money is still tight. The coffee was still a gift, and I am saying thank you here as well as to him." },
    { key: "quiet-afternoon", author: "aisha", hours: 160, tags: ["faith-doubts"], summary: "I asked God for a sign and got a quiet afternoon. I am trying not to call that nothing.", details: "No voice. No sudden fix. Just an hour that was not frantic. I am sitting with the possibility that quiet can be an answer of a kind. I am not sure yet." },
    { key: "came-back", author: "isaac", hours: 176, tags: ["addiction"], summary: "I slipped last month and I came back. Welcome back was the sentence I needed, so I am saying it to myself here.", details: "I am not starting from shame. I am starting from today. If you have come back too, you do not owe the room a confession. You can just be here." },
    { key: "my-name", author: "leila", hours: 200, tags: ["gratitude", "loneliness"], summary: "Someone at church remembered my name. It was a small thing and it carried me through Tuesday.", details: "I have been new there for months. She said it correctly and asked nothing else of me. I am thankful for a small mercy that did not need a speech." },
    { key: "sofa", author: "mateo", hours: 220, tags: ["family", "gratitude"], summary: "My son asked if I was sad. I said yes, and he stayed on the sofa. I am grateful and a little undone.", details: "I did not turn it into a lesson for him. We sat. I want to remember that I told the truth to a child and the room stayed kind." },
    { key: "moved-again", author: "hana", hours: 240, tags: ["health", "anxiety"], summary: "The appointment was moved again. I am packing a book and a psalm and not the worst story.", details: "Waiting is its own work. I am not asking anyone to guess the outcome. If you are in a waiting room this week, in any country, I am in one too." },
    { key: "the-nod", author: "felix", hours: 260, tags: ["loneliness"], summary: "I have lived in this city a year. Today a neighbor nodded. I nodded back. That is the news.", details: "It is a small news item and it is mine. I am not lonely every hour. I am lonely enough that a nod mattered. Europe, evening, a staircase." },
    { key: "this-week", author: "aisha", hours: 280, tags: ["finances", "gratitude"], summary: "We have enough for this week. I want to say that out loud before the worry talks over it.", details: "Next month is not solved. This week has rice and fare and the medicine. I am thanking God for a week that holds, and I am not pretending the worry has left." },
    { key: "slept", author: "isaac", hours: 310, tags: ["gratitude", "anxiety"], summary: "I slept through the night. I am thanking God for a plain, unremarkable rest.", details: "No dream I need to interpret. Just sleep. After a month of waking at three, this feels like answered prayer in a very ordinary shape." },
  ];

  const postId = new Map<string, string>();
  const intentCycle = ["hope", "hear", "prayer", "share", "journal"] as const;
  const nearbyIntents: Record<string, (typeof intentCycle)[number]> = {
    strand: "hear",
    "wide-sky": "journal",
    "warm-evening": "hope",
    "parking-lot": "hear",
    "car-prayer": "prayer",
    "the-door": "share",
    soup: "journal",
  };
  for (const [index, post] of postInput.entries()) {
    if (post.cell && !areaCells[post.cell]) throw new Error(`Missing cell ${post.cell}`);
    const intent = nearbyIntents[post.key] ?? intentCycle[index % intentCycle.length];
    const created = await prisma.post.create({
      data: {
        authorId: uid(post.author),
        summary: post.summary,
        details: post.details,
        anonymous: true,
        intent,
        prayerRequest: intent === "prayer",
        shareNearby: Boolean(post.cell),
        areaCell: post.cell ? areaCells[post.cell] : null,
        createdAt: hoursAgo(post.hours),
        tags: { create: post.tags.map((tagSlug) => ({ tagSlug })) },
      },
    });
    postId.set(post.key, created.id);
  }
  const post = (key: string) => {
    const id = postId.get(key);
    if (!id) throw new Error(`Missing post ${key}`);
    return id;
  };

  const psalm = await prisma.passage.findUnique({ where: { key: "Psalm 34:18" } });
  const thanksVerse = await prisma.passage.findUnique({ where: { key: "Psalm 107:1" } });
  const isaiah = await prisma.passage.findUnique({ where: { key: "Isaiah 41:10" } });
  const replies = [
    { key: "ruth-cup", post: "cup", author: "ruth", kind: "support", hours: 180, body: "I lost my father in March. I will not tell you it gets easy on a schedule. I still set his chair straight. I am with you in the morning quiet." },
    { key: "elena-cup", post: "cup", author: "elena", kind: "relatable", hours: 170, body: "I am going through a quieter kind of loss, a city without my people. Your cup made me cry in a good way. I am here." },
    { key: "samuel-cup", post: "cup", author: "samuel", kind: "scripture", hours: 160, passage: "Psalm 34:18", body: `A passage that has sat with me in the quiet:\n\n${psalm?.reference} (KJV)\n${psalm?.text}\n\nNo hurry to feel mended.` },
    { key: "hannah-cup", post: "cup", author: "hannah", kind: "quick", hours: 150, body: "Praying for you" },
    { key: "samuel-chest", post: "chest", author: "samuel", kind: "relatable", hours: 150, body: "I am going through this too. Messages sit unread because my chest decides they are a cliff. You are not behind. You are in a body that is working hard." },
    { key: "amara-leaving", post: "leaving", author: "amara", kind: "support", hours: 140, body: "Ten more minutes in the room is a brave plan. You do not have to win the conversation. I am glad you have a quiet name for this." },
    { key: "ruth-leaving", post: "leaving", author: "ruth", kind: "scripture", hours: 130, passage: "Proverbs 15:1", body: "A soft answer is not the same as disappearing. Proverbs 15:1 has helped me stay without shouting. You can leave the room and still love them." },
    { key: "amara-radio", post: "radio", author: "amara", kind: "support", hours: 120, body: "I am in West Africa, and the house is quiet for a different reason. Your radio dinner is a kind of courage. From far away, I am eating too." },
    { key: "hannah-radio", post: "radio", author: "hannah", kind: "relatable", hours: 110, body: "I am going through this too, on the other side of the world. The beautiful city and the empty table can be true together." },
    { key: "jonah-closed", post: "closed", author: "jonah", kind: "relatable", hours: 100, body: "I am going through this too. Some days prayer is just sitting in the closed room so it is not empty of me. I am not going to explain God to you." },
    { key: "kevin-closed", post: "closed", author: "kevin", kind: "scripture", hours: 90, passage: "Mark 9:24", body: "There is an old prayer that is mostly honesty: Lord, I believe; help thou mine unbelief. Mark 9:24. You can borrow it. You can also just sit." },
    { key: "samuel-finished", post: "finished", author: "samuel", kind: "support", hours: 100, body: "Being good at the work and being gone from your life can happen at the same time. Rest is not a failed task." },
    { key: "ruth-bills", post: "bills", author: "ruth", kind: "support", hours: 80, body: "Asking God about money is not small. Fear of the envelope is human. I am not going to tell you a formula." },
    { key: "mei-bills", post: "bills", author: "mei", kind: "scripture", hours: 70, passage: "Matthew 6:31-33", body: "Matthew 6:31-33 has been a place I sit when the numbers scare me. It does not pay the bill. It keeps me from calling myself faithless." },
    { key: "amara-tests", post: "tests", author: "amara", kind: "support", hours: 90, body: "I will keep you company in the waiting. I do not need the name of the test. Tea and a psalm are enough of a plan." },
    { key: "jonah-tests", post: "tests", author: "jonah", kind: "quick", hours: 80, body: "I'm here with you" },
    { key: "mei-day46", post: "day46", author: "mei", kind: "support", hours: 40, body: "Day 46 is a real day. The quiet evenings are part of it, not a sign you are doing it wrong. I am in another time zone and still in the circle with you." },
    { key: "ruth-day46", post: "day46", author: "ruth", kind: "quick", hours: 30, body: "You're not alone" },
    { key: "elena-table", post: "table", author: "elena", kind: "relatable", hours: 60, body: "I am going through a different ending, and I also cook too much. You can put the second plate back as many times as you need." },
    { key: "amara-table", post: "table", author: "amara", kind: "support", hours: 50, body: "Kindness and an ending can sit in the same kitchen. I am sorry the chair is empty. I will not rush you past it." },
    { key: "ruth-despair", post: "despair", author: "ruth", kind: "support", hours: 28, body: "Thank you for saying you are still here. I am glad you have a friend to call. I am not a crisis service. I can sit with you while you make that call." },
    { key: "kevin-despair", post: "despair", author: "kevin", kind: "support", hours: 27, body: "A caretaker is reading, and so are ordinary people. If the thoughts get louder, findahelpline.com can point you to local help. You do not owe us a performance of being fine." },
    { key: "samuel-despair", post: "despair", author: "samuel", kind: "scripture", hours: 26, passage: "Psalm 42:11", body: "Psalm 42:11 does not shame the downcast soul. It sits next to it and asks why, kindly. I am praying, and I am also glad you named a friend." },
    { key: "ruth-outside", post: "outside", author: "ruth", kind: "support", hours: 0.2, body: "Ten minutes outside counts. I am glad you came back in and told us." },
    { key: "elena-soup", post: "soup", author: "elena", kind: "support", hours: 6, body: "A neighbor who does not demand cheerfulness is a gift. I am glad you let the tears happen in the kitchen." },
    { key: "ruth-soup", post: "soup", author: "ruth", kind: "quick", hours: 5, body: "Thank you for trusting us with this" },
    { key: "amara-welcome", post: "welcome", author: "amara", kind: "quick", hours: 20, body: "I'm here with you" },
    { key: "luca-room", post: "room", author: "luca", kind: "support", hours: 40, body: "A quiet name is a mercy when family might be nearby. Your one honest sentence is enough for tonight." },
    { key: "david-praise", post: "praise", author: "david", kind: "relatable", hours: 10, body: "I am going through a version of this with work that never quite covers the month. Praise can land on a life you are not inside of. You are allowed to come back slowly." },
    { key: "ruth-sister", post: "sister-called", author: "ruth", kind: "support", hours: 8, body: "A first call after a careful year is a tender mercy. I am glad you could answer her honestly." },
    { key: "aisha-sister", post: "sister-called", author: "aisha", kind: "relatable", hours: 7, body: "I am going through a long quiet with my own family. Thank you for saying the prayer was small and still real." },
    { key: "samuel-sister", post: "sister-called", author: "samuel", kind: "scripture", hours: 6, passage: "Psalm 107:1", body: `${thanksVerse?.reference} (KJV)\n${thanksVerse?.text}\n\nYou do not have to make it larger than it was.` },
    { key: "mei-sister", post: "sister-called", author: "mei", kind: "quick", hours: 5, body: "Praying for you" },
    { key: "leila-sister", post: "sister-called", author: "leila", kind: "support", hours: 4, body: "I am in another country and I still felt the relief in your sentence. Thank you for writing it down." },
    { key: "david-envelope", post: "envelope", author: "david", kind: "relatable", hours: 40, body: "I am going through this too. The smaller bill is still a real payment. I will not call the larger one a verdict." },
    { key: "ruth-envelope", post: "envelope", author: "ruth", kind: "support", hours: 36, body: "Trying counts. I am not going to hand you a budget. I am glad you said the sentence out loud." },
    { key: "mei-envelope", post: "envelope", author: "mei", kind: "scripture", hours: 30, passage: "Philippians 4:19", body: "Philippians 4:19 has sat with me when the month is thin. It does not pretend the envelope is gone." },
    { key: "amara-envelope", post: "envelope", author: "amara", kind: "quick", hours: 24, body: "I'm here with you" },
    { key: "luca-day12", post: "day12", author: "luca", kind: "support", hours: 60, body: "Day 12 is a whole day. Telling the truth before the evening got clever is the kind of courage I trust." },
    { key: "hannah-day12", post: "day12", author: "hannah", kind: "relatable", hours: 50, body: "I am going through the loud part of the evening too, on another coastline. Tea in the kitchen is a good place." },
    { key: "samuel-day12", post: "day12", author: "samuel", kind: "scripture", hours: 44, passage: "Isaiah 41:10", body: `${isaiah?.reference} (KJV)\n${isaiah?.text}\n\nNo speech required.` },
    { key: "jonah-day12", post: "day12", author: "jonah", kind: "quick", hours: 40, body: "You're not alone" },
    { key: "mei-day12b", post: "day12", author: "mei", kind: "support", hours: 36, body: "I am glad you stayed in the kitchen. From far away, that still counts as company." },
    { key: "amara-pain", post: "ordinary-pain", author: "amara", kind: "support", hours: 30, body: "Ordinary pain is still pain. I will not offer a cure. I can sit with the psalm you already have." },
    { key: "ruth-pain", post: "ordinary-pain", author: "ruth", kind: "scripture", hours: 28, passage: "Psalm 30:2", body: "Psalm 30:2 has been a place I stand when the body is the whole story. You do not owe the comments a chart." },
    { key: "hana-pain", post: "ordinary-pain", author: "hana", kind: "quick", hours: 20, body: "I'm here with you" },
    { key: "felix-slept", post: "slept", author: "felix", kind: "support", hours: 280, body: "An ordinary night of sleep is a mercy. I am glad you named it without dressing it up." },
    { key: "leila-scan", post: "better-scan", author: "leila", kind: "relatable", hours: 18, body: "I am going through the strange fear that arrives with better news. Grateful and braced can share an afternoon." },
    { key: "noah-plant", post: "plant", author: "noah", kind: "support", hours: 70, body: "Watering the plant is a complete day. I will not talk to you about timelines." },
    { key: "priya-nod", post: "the-nod", author: "priya", kind: "relatable", hours: 200, body: "I am going through a new city too. A nod on a staircase is real news. I am glad you nodded back." },
  ];

  const replyId = new Map<string, string>();
  for (const reply of replies) {
    const created = await prisma.reply.create({
      data: {
        postId: post(reply.post),
        authorId: uid(reply.author),
        kind: reply.kind,
        body: reply.body,
        anonymous: true,
        passageId: reply.passage ? pid(reply.passage) : null,
        createdAt: hoursAgo(reply.hours),
      },
    });
    replyId.set(reply.key, created.id);
  }
  const rid = (key: string) => {
    const id = replyId.get(key);
    if (!id) throw new Error(`Missing reply ${key}`);
    return id;
  };

  const reactionInput: Array<[string, "post" | "reply", string, string]> = [
    // The same person can leave several different emoji. Each kind is still once.
    ["amara", "post", "outside", "🙏"],
    ["amara", "post", "outside", "❤️"],
    ["amara", "post", "outside", "🤗"],
    ["ruth", "post", "outside", "🙏"],
    ["elena", "post", "outside", "❤️"],
    ["samuel", "post", "outside", "🤗"],
    ["hannah", "post", "outside", "🙏"],
    ["mei", "post", "outside", "❤️"],
    ["amara", "reply", "ruth-outside", "🙏"],
    ["amara", "reply", "ruth-outside", "❤️"],
    ["elena", "reply", "ruth-outside", "🙏"],
    ["samuel", "reply", "ruth-outside", "❤️"],
    ["mei", "reply", "ruth-outside", "🤗"],
    ["amara", "reply", "ruth-cup", "🙏"],
    ["amara", "reply", "ruth-cup", "🤗"],
    ["ruth", "post", "cup", "❤️"],
    ["ruth", "post", "cup", "🙏"],
    ["elena", "post", "cup", "❤️"],
    ["hannah", "post", "cup", "🤗"],
    ["samuel", "post", "cup", "🙏"],
    ["kevin", "post", "cup", "❤️"],
    ["mei", "post", "despair", "🙏"],
    ["amara", "post", "despair", "🤗"],
    ["jonah", "post", "chest", "💪"],
    ["amara", "reply", "ruth-cup", "❤️"],
    ["elena", "reply", "ruth-cup", "🙏"],
    ["hannah", "reply", "ruth-cup", "🤗"],
    ["noah", "reply", "ruth-cup", "❤️"],
    ["luca", "reply", "ruth-cup", "🙏"],
    ["david", "reply", "ruth-cup", "🤗"],
    ["ruth", "reply", "amara-tests", "❤️"],
    ["samuel", "reply", "amara-tests", "🙏"],
    ["mei", "reply", "amara-tests", "🤗"],
    ["jonah", "reply", "amara-radio", "❤️"],
    ["hannah", "reply", "amara-radio", "🙏"],
    ["luca", "reply", "amara-table", "❤️"],
    ["elena", "reply", "samuel-cup", "🙏"],
    ["amara", "reply", "samuel-chest", "❤️"],
    ["mei", "reply", "samuel-chest", "💪"],
    ["ruth", "reply", "jonah-closed", "🙏"],
    ["kevin", "reply", "jonah-closed", "❤️"],
    ["amara", "post", "tests", "🙏"],
    ["noah", "post", "radio", "🤗"],
    ["luca", "post", "day46", "💪"],
    ["mei", "post", "day46", "❤️"],
    ["ruth", "post", "sister-called", "🙏"],
    ["aisha", "post", "sister-called", "❤️"],
    ["samuel", "post", "sister-called", "🙏"],
    ["mei", "post", "sister-called", "🤗"],
    ["leila", "post", "sister-called", "❤️"],
    ["kevin", "post", "sister-called", "🙏"],
    ["david", "post", "envelope", "🙏"],
    ["amara", "post", "envelope", "🤗"],
    ["mei", "post", "envelope", "❤️"],
    ["luca", "post", "day12", "💪"],
    ["hannah", "post", "day12", "🙏"],
    ["samuel", "post", "day12", "❤️"],
    ["jonah", "post", "day12", "🤗"],
    ["amara", "post", "ordinary-pain", "🤗"],
    ["ruth", "post", "ordinary-pain", "🙏"],
    ["hana", "post", "ordinary-pain", "❤️"],
    ["felix", "post", "slept", "🙏"],
    ["isaac", "post", "slept", "❤️"],
    ["leila", "post", "better-scan", "🙏"],
    ["noah", "post", "plant", "🤗"],
    ["elena", "post", "the-nod", "❤️"],
    ["priya", "post", "the-nod", "🤗"],
    ["mateo", "post", "bus", "💪"],
    ["jonah", "post", "bus", "🙏"],
    ["aisha", "post", "nightshift", "❤️"],
    ["hana", "post", "other-lights", "🤗"],
    ["felix", "post", "coffee", "🙏"],
    ["ruth", "reply", "ruth-sister", "❤️"],
    ["hana", "reply", "samuel-sister", "🙏"],
    ["luca", "reply", "luca-day12", "💪"],
    ["mateo", "reply", "samuel-day12", "🙏"],
  ];
  for (const [who, targetType, target, emoji] of reactionInput) {
    await prisma.reaction.create({
      data: {
        userId: uid(who),
        targetType,
        targetId: targetType === "post" ? post(target) : rid(target),
        emoji,
      },
    });
  }

  const thanks: Array<[string, string]> = [
    ["amara", "ruth-cup"],
    ["ruth", "amara-tests"],
    ["jonah", "samuel-chest"],
    ["samuel", "jonah-closed"],
    ["elena", "hannah-radio"],
    ["hannah", "elena-table"],
  ];
  for (const [from, replyKey] of thanks) {
    const reply = replies.find((item) => item.key === replyKey);
    if (!reply) throw new Error(replyKey);
    await prisma.appreciation.create({
      data: { fromUserId: uid(from), toUserId: uid(reply.author), replyId: rid(replyKey) },
    });
  }

  const follows = [
    ["amara", "ruth"], ["amara", "elena"], ["amara", "luca"], ["amara", "hannah"],
    ["ruth", "amara"], ["ruth", "noah"], ["ruth", "hannah"],
    ["jonah", "samuel"], ["jonah", "mei"],
    ["elena", "amara"], ["elena", "hannah"],
    ["samuel", "jonah"], ["samuel", "kevin"],
    ["mei", "luca"], ["mei", "jonah"],
    ["david", "amara"],
    ["hannah", "elena"], ["hannah", "amara"],
    ["luca", "mei"], ["luca", "ruth"],
    ["noah", "ruth"],
    ["kevin", "amara"], ["kevin", "noah"], ["kevin", "luca"],
    ["priya", "elena"],
  ];
  for (const [from, to] of follows) {
    await prisma.follow.create({ data: { followerId: uid(from), followingId: uid(to) } });
  }

  await prisma.report.create({
    data: {
      reporterId: uid("mei"),
      targetType: "post",
      targetId: post("despair"),
      reason: "I think someone may be unsafe",
      note: "They said they are still here and have a friend to call. I wanted a caretaker to see it.",
      status: "open",
    },
  });

  const morning = await prisma.supportGroup.create({
    data: {
      name: "Morning light",
      intention: "A small anonymous circle for people practicing another honest day. Missing a day is not a verdict.",
      tagSlug: "addiction",
      cadence: "daily",
      createdById: uid("luca"),
    },
  });
  const table = await prisma.supportGroup.create({
    data: {
      name: "The long table",
      intention: "Grief, named slowly, once a week. You may bring a person’s name or bring nothing but your presence.",
      tagSlug: "grief",
      cadence: "weekly",
      createdById: uid("amara"),
    },
  });
  const unclenched = await prisma.supportGroup.create({
    data: {
      name: "Unclenched",
      intention: "For tight chests and ordinary tasks that feel large. People join from any time zone.",
      tagSlug: "anxiety",
      cadence: "daily",
      createdById: uid("jonah"),
    },
  });
  await prisma.supportGroup.create({
    data: {
      name: "After the lamp",
      intention: "Work, rest, and the evening when the list is still long. No advice about working harder.",
      tagSlug: "work",
      cadence: "weekly",
      createdById: uid("mei"),
      members: { create: ["mei", "david", "samuel", "priya", "hannah"].map((key) => ({ userId: uid(key) })) },
    },
  });

  const morningMembers = ["luca", "mei", "jonah", "amara", "david", "hannah", "samuel", "ruth"];
  const tableMembers = ["amara", "ruth", "hannah", "elena", "noah", "kevin", "priya"];
  const anxietyMembers = ["jonah", "samuel", "mei", "priya", "elena", "noah", "david", "luca"];
  await prisma.groupMember.createMany({
    data: [
      ...morningMembers.map((key) => ({ groupId: morning.id, userId: uid(key) })),
      ...tableMembers.map((key) => ({ groupId: table.id, userId: uid(key) })),
      ...anxietyMembers.map((key) => ({ groupId: unclenched.id, userId: uid(key) })),
    ],
  });

  async function goal(groupId: string, who: string, title: string, cadence: string, offsets: number[], note: string, welcomedAt?: number) {
    const created = await prisma.goal.create({
      data: { groupId, userId: uid(who), title, cadence },
    });
    for (const offset of offsets) {
      const periodKey = cadence === "weekly"
        ? offset === 0
          ? currentPeriod("weekly")
          : previousPeriod("weekly", currentPeriod("weekly"))
        : dayKey(offset);
      await prisma.checkIn.create({
        data: {
          goalId: created.id,
          groupId,
          userId: uid(who),
          mood: offset === welcomedAt ? "Tender" : offset === 0 ? "Steady" : "Lighter",
          doing: offset === welcomedAt ? "tried" : "showed-up",
          note,
          periodKey,
          welcomed: offset === welcomedAt,
        },
      });
    }
    return created.id;
  }

  await goal(morning.id, "luca", "Sober 30 days", "daily", [-8, -7, -6, -5, 0], "The evening was quiet and I stayed.", 0);
  await goal(morning.id, "mei", "Pray daily", "daily", [-6, -5, -4, -3, -2, -1, 0], "A short prayer before the inbox.");
  await goal(morning.id, "jonah", "Walk each morning", "daily", [-5, -4, -3, -2], "Ten minutes around the block.");
  await goal(morning.id, "amara", "Be honest about the craving", "daily", [-2, -1, 0], "I told the circle instead of pretending.");
  await goal(morning.id, "amara", "A short prayer before sleep", "daily", [-2, -1], "Just a few honest lines.");
  await goal(morning.id, "david", "Call someone before I isolate", "daily", [-10, -9, -8], "I reached out, then the days got full.");
  await goal(morning.id, "hannah", "Keep evenings gentle", "daily", [-1, 0], "Tea instead of the old pattern.");
  await goal(morning.id, "samuel", "Read a psalm when it gets loud", "daily", [-1], "Psalm 46, slowly.");
  await goal(morning.id, "ruth", "Pray for this circle", "daily", [-3, -2, -1, 0], "Held the names without rushing them.");

  const week = currentPeriod("weekly");
  const lastWeek = previousPeriod("weekly", week);
  async function weekly(who: string, title: string, keys: string[], note: string) {
    const created = await prisma.goal.create({
      data: { groupId: table.id, userId: uid(who), title, cadence: "weekly" },
    });
    for (const periodKey of keys) {
      await prisma.checkIn.create({
        data: {
          goalId: created.id,
          groupId: table.id,
          userId: uid(who),
          mood: "Tender",
          doing: "showed-up",
          note,
          periodKey,
          welcomed: false,
        },
      });
    }
  }
  await weekly("amara", "Say my mother’s name this week", [lastWeek, week], "I said her name out loud while the kettle boiled.");
  await weekly("ruth", "Visit the quiet and not rush it", [week], "I sat for twenty minutes without fixing it.");
  await weekly("hannah", "Write one memory down", [lastWeek], "A story about the second plate.");
  await weekly("elena", "Let someone sit with me", [week], "I ate with the circle instead of only the radio.");

  const pairs: Array<[string, string, string]> = [
    [morning.id, "luca", "mei"],
    [morning.id, "jonah", "amara"],
    [morning.id, "david", "hannah"],
    [morning.id, "samuel", "ruth"],
    [table.id, "amara", "ruth"],
    [table.id, "hannah", "elena"],
    [unclenched.id, "jonah", "samuel"],
  ];
  for (const [groupId, a, b] of pairs) {
    await prisma.accountabilityPair.create({ data: { groupId, userAId: uid(a), userBId: uid(b) } });
  }
  await prisma.notification.create({
    data: {
      userId: uid("amara"),
      kind: "thinking",
      title: "Still Water is thinking of you",
      body: "A quiet tap from your partner. Nothing is asked of you.",
      href: `/circles/${morning.id}`,
      dedupeKey: `thinking:${morning.id}:${uid("jonah")}:seed`,
    },
  });

  const circleNotes = [
    { groupId: morning.id, user: "mei", kind: "chat", body: "I lit a candle before the day started. That was the whole prayer.", hours: 20 },
    { groupId: morning.id, user: "luca", kind: "chat", body: "Welcome back to me, I suppose. I am here today.", hours: 6 },
    { groupId: morning.id, user: "amara", kind: "encouragement", body: "Glad is a quiet word. I am glad you are here, Patient Cedar.", about: "luca", hours: 5 },
    { groupId: morning.id, user: "ruth", kind: "nudge", body: "Still Water, if you walk or if you do not, you are still in this circle.", about: "jonah", hours: 3 },
    { groupId: morning.id, user: "samuel", kind: "passage", body: "A passage if it helps.\n\nIsaiah 41:10 (KJV)\nFear thou not; for I am with thee.", about: "jonah", passage: "Isaiah 41:10", hours: 2 },
    { groupId: table.id, user: "amara", kind: "chat", body: "This week I said her name. That was the check-in.", hours: 10 },
    { groupId: unclenched.id, user: "jonah", kind: "chat", body: "The message is still unanswered and I am still a person. Checking in from North America.", hours: 8 },
  ];
  for (const note of circleNotes) {
    await prisma.groupMessage.create({
      data: {
        groupId: note.groupId,
        userId: uid(note.user),
        kind: note.kind,
        body: note.body,
        aboutUserId: note.about ? uid(note.about) : null,
        passageId: note.passage ? pid(note.passage) : null,
        createdAt: hoursAgo(note.hours),
      },
    });
  }

  const evening = await prisma.listeningSession.create({
    data: {
      title: "Evening psalm",
      description: "A slow pass through Psalm 23. Come from any time zone. Silence is part of the room.",
      passageId: pid("Psalm 23:1-4"),
      hostId: uid("kevin"),
      startsAt: hoursAgo(1),
      liveStartedAt: new Date(),
    },
  });
  const circleReading = await prisma.listeningSession.create({
    data: {
      title: "A psalm for Morning light",
      description: "The circle is listening to a passage about being lifted out of a pit. Stay as long as you like.",
      passageId: pid("Psalm 40:1-3"),
      hostId: uid("luca"),
      groupId: morning.id,
      startsAt: hoursAgo(2),
      liveStartedAt: new Date(Date.now() - 60 * 1000),
    },
  });
  const later = await prisma.listeningSession.create({
    data: {
      title: "A quiet sitting with Isaiah",
      description: "Isaiah 41:10, read together. It begins tomorrow. You can arrive late.",
      passageId: pid("Isaiah 41:10"),
      hostId: uid("ruth"),
      startsAt: new Date(Date.now() + 20 * 60 * 60 * 1000),
    },
  });

  const seated: Array<[string, string[]]> = [
    [evening.id, ["kevin", "amara", "ruth", "elena", "hannah"]],
    [circleReading.id, ["luca", "mei", "amara", "ruth", "jonah"]],
  ];
  for (const [sessionId, keys] of seated) {
    for (const key of keys) {
      await prisma.sessionParticipant.create({
        data: { sessionId, userId: uid(key), lastSeen: hoursAgo(3) },
      });
    }
  }
  const roomLines: Array<[string, string, string, number]> = [
    [evening.id, "kevin", "We can just listen. There is no need to fill the quiet.", 1],
    [evening.id, "amara", "I am here. Thank you.", 0.8],
    [evening.id, "ruth", "Psalm 23 has sat with me on hard days.", 0.6],
    [evening.id, "elena", "Listening from far away. Glad to be in the room.", 0.4],
    [circleReading.id, "luca", "Day by day. I am glad the circle is in one room.", 0.7],
    [circleReading.id, "mei", "I have the soft music on, very low.", 0.5],
  ];
  for (const [sessionId, who, body, hours] of roomLines) {
    await prisma.sessionMessage.create({
      data: { sessionId, userId: uid(who), body, createdAt: hoursAgo(hours) },
    });
  }
  await prisma.sessionInvite.create({
    data: { sessionId: evening.id, fromUserId: uid("ruth"), toUserId: uid("amara"), status: "pending" },
  });

  await deriveGraph();
  const recent = ["outside", "soup", "praise", "despair", "welcome", "room"];
  for (const key of recent) {
    await notifySupporters(post(key));
  }

  const pairKey = [uid("amara"), uid("ruth")].sort().join(":");
  await prisma.notification.create({
    data: {
      userId: uid("amara"),
      kind: "mutual",
      title: "You and Warm Hearth have been a help to each other",
      body: "You are in different parts of the world. If you ever want to sit in a listening room together, you can invite them. There is no hurry.",
      href: `/profile/${uid("ruth")}`,
      dedupeKey: `mutual:${pairKey}`,
    },
  });
  await prisma.notification.create({
    data: {
      userId: uid("amara"),
      kind: "invite",
      title: "Warm Hearth invited you to listen",
      body: "“Evening psalm” is a quiet room. You can come or leave it for another day.",
      href: `/sessions/${evening.id}`,
      dedupeKey: `invite:${evening.id}:${uid("ruth")}`,
    },
  });
  await prisma.notification.create({
    data: {
      userId: uid("amara"),
      kind: "nudge",
      title: "Morning light has room for a note",
      body: "A check-in is open if you want it. Nothing is overdue.",
      href: `/circles/${morning.id}`,
      dedupeKey: `circle-open:${morning.id}:${dayKey(0)}`,
    },
  });
  await prisma.notification.create({
    data: {
      userId: uid("kevin"),
      kind: "report",
      title: "A note was set aside for a caretaker",
      body: "I think someone may be unsafe",
      href: "/admin",
    },
  });

  await prisma.user.update({ where: { id: uid("ruth") }, data: { isModerator: true } });
  await prisma.user.update({
    where: { id: uid("amara") },
    data: { remindVerse: true, remindCircle: true, remindHour: 8, preferredLanguage: "en" },
  });
  await prisma.user.update({ where: { id: uid("hana") }, data: { preferredLanguage: "es" } });

  for (const key of ["tests", "closed", "sister-called", "envelope", "day12", "ordinary-pain", "slept"]) {
    await prisma.post.update({ where: { id: post(key) }, data: { prayerRequest: true, intent: "prayer" } });
  }
  await prisma.post.update({
    where: { id: post("sister-called") },
    data: {
      answered: true,
      answeredNote: "She called, and we talked for twenty minutes. I am letting that be enough.",
      answeredAt: hoursAgo(2),
    },
  });
  for (const [who, key] of [
    ["ruth", "tests"],
    ["amara", "tests"],
    ["jonah", "closed"],
    ["kevin", "closed"],
    ["mei", "closed"],
    ["samuel", "sister-called"],
    ["leila", "sister-called"],
    ["david", "envelope"],
    ["amara", "envelope"],
    ["luca", "day12"],
    ["mei", "day12"],
    ["ruth", "ordinary-pain"],
    ["felix", "slept"],
    ["isaac", "slept"],
  ] as const) {
    await prisma.prayer.create({ data: { postId: post(key), userId: uid(who) } });
  }

  await prisma.moodCheck.create({ data: { userId: uid("amara"), dayKey: dayKey(0), mood: "grateful" } });
  await prisma.moodCheck.create({ data: { userId: uid("jonah"), dayKey: dayKey(0), mood: "anxious" } });
  await prisma.moodCheck.create({ data: { userId: uid("leila"), dayKey: dayKey(-1), mood: "heavy" } });

  for (const dayNumber of [1, 2, 3]) {
    await prisma.readingProgress.create({ data: { userId: uid("amara"), planSlug: "grief", dayNumber } });
  }
  await prisma.readingProgress.create({ data: { userId: uid("luca"), planSlug: "hope", dayNumber: 1 } });
  await prisma.groupPlan.create({ data: { groupId: morning.id, planSlug: "hope" } });

  const privatePrayer = await prisma.journalEntry.create({
    data: {
      userId: uid("amara"),
      kind: "prayer",
      body: "Keep me near the people who do not ask me to be finished.\nAnd thank you for the soup.",
    },
  });
  await prisma.journalEntry.create({
    data: {
      userId: uid("jonah"),
      kind: "note",
      body: "The bus was too much. The walk after was enough. I do not need to explain that to anyone but this page.",
    },
  });
  const sharedLine = await prisma.post.create({
    data: {
      authorId: uid("amara"),
      summary: "Keep me near the people who do not ask me to be finished.",
      anonymous: true,
      createdAt: hoursAgo(3),
      tags: { create: [{ tagSlug: "faith-doubts" }] },
    },
  });
  await prisma.journalEntry.update({
    where: { id: privatePrayer.id },
    data: { sharedPostId: sharedLine.id },
  });

  for (const key of ["Psalm 23:1-4", "Psalm 34:18", "Psalm 107:1"]) {
    await prisma.savedPassage.create({ data: { userId: uid("amara"), passageId: pid(key) } });
  }
  await prisma.savedPassage.create({ data: { userId: uid("hana"), passageId: pid("Isaiah 41:10") } });

  await prisma.appreciation.update({
    where: { fromUserId_replyId: { fromUserId: uid("amara"), replyId: rid("ruth-cup") } },
    data: { note: "The chair you still straighten helped me keep setting the cup. Thank you for not giving me a schedule." },
  });

  const tables = [
    "User", "Tag", "Post", "PostTag", "Reply", "Reaction", "Passage", "PassageTag", "Follow",
    "Interaction", "SupportSkill", "Appreciation", "Notification", "Report",
    "ListeningSession", "SessionParticipant", "SessionMessage", "SessionInvite",
    "SupportGroup", "GroupMember", "Goal", "CheckIn", "AccountabilityPair", "GroupMessage",
    "Prayer", "MoodCheck", "ReadingProgress", "GroupPlan", "JournalEntry", "SavedPassage",
  ];
  for (const table of tables) {
    await prisma.$executeRawUnsafe(`UPDATE "${table}" SET "isSeed" = true`);
  }

  const counts = await prisma.passageTag.groupBy({ by: ["tagSlug"], _count: true });
  const short = counts.filter((row) => row._count < 10);
  if (short.length) {
    throw new Error(`Passage tags under 10: ${JSON.stringify(short)}`);
  }
  console.log(`Seeded Easy Yoke with plain words for ${passages.length} passages`);
  console.log("Demo password: demo1234");
  console.log("Evening room", evening.id);
  console.log("Morning light", morning.id, "reading", circleReading.id);
  console.log("Scheduled", later.id);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
