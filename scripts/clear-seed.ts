import { prisma } from "../src/lib/db";
import { tags } from "../src/config/tags";

/**
 * Removes example people and everything they did.
 * The situation labels and the King James library stay, so a real launch
 * still has passages and categories. Those rows remain marked isSeed.
 */
export async function clearExampleCommunity() {
  const seedUser = { isSeed: true };
  const [seededPeople, seededNotes, seededCircles, seededRooms] = await Promise.all([
    prisma.user.count({ where: { isSeed: true } }),
    prisma.post.count({ where: { isSeed: true } }),
    prisma.supportGroup.count({ where: { isSeed: true } }),
    prisma.listeningSession.count({ where: { isSeed: true } }),
  ]);

  await prisma.block.deleteMany({ where: { OR: [{ blocker: seedUser }, { blocked: seedUser }] } });
  await prisma.prayer.deleteMany({ where: { OR: [{ isSeed: true }, { user: seedUser }, { post: { isSeed: true } }] } });
  await prisma.moodCheck.deleteMany({ where: { OR: [{ isSeed: true }, { user: seedUser }] } });
  await prisma.readingProgress.deleteMany({ where: { OR: [{ isSeed: true }, { user: seedUser }] } });
  await prisma.journalEntry.deleteMany({ where: { OR: [{ isSeed: true }, { user: seedUser }] } });
  await prisma.savedPassage.deleteMany({ where: { OR: [{ isSeed: true }, { user: seedUser }] } });
  await prisma.groupPlan.deleteMany({ where: { OR: [{ isSeed: true }, { group: { isSeed: true } }] } });

  await prisma.sessionMessage.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }, { session: { isSeed: true } }] },
  });
  await prisma.sessionParticipant.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }, { session: { isSeed: true } }] },
  });
  await prisma.sessionInvite.deleteMany({
    where: {
      OR: [
        { isSeed: true },
        { session: { isSeed: true } },
        { fromUser: seedUser },
        { toUser: seedUser },
      ],
    },
  });
  await prisma.listeningSession.deleteMany({
    where: { OR: [{ isSeed: true }, { host: seedUser }] },
  });

  await prisma.groupMessage.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }, { group: { isSeed: true } }] },
  });
  await prisma.checkIn.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }, { group: { isSeed: true } }] },
  });
  await prisma.accountabilityPair.deleteMany({
    where: {
      OR: [{ isSeed: true }, { group: { isSeed: true } }, { userA: seedUser }, { userB: seedUser }],
    },
  });
  await prisma.goal.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }, { group: { isSeed: true } }] },
  });
  await prisma.groupMember.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }, { group: { isSeed: true } }] },
  });
  await prisma.supportGroup.deleteMany({
    where: { OR: [{ isSeed: true }, { createdBy: seedUser }] },
  });

  await prisma.appreciation.deleteMany({
    where: { OR: [{ isSeed: true }, { fromUser: seedUser }, { toUser: seedUser }] },
  });
  await prisma.reaction.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }] },
  });
  await prisma.report.deleteMany({
    where: { OR: [{ isSeed: true }, { reporter: seedUser }] },
  });
  await prisma.notification.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }] },
  });
  await prisma.reply.deleteMany({
    where: { OR: [{ isSeed: true }, { author: seedUser }, { post: { isSeed: true } }] },
  });
  await prisma.postTag.deleteMany({
    where: { OR: [{ isSeed: true }, { post: { isSeed: true } }] },
  });
  await prisma.post.deleteMany({
    where: { OR: [{ isSeed: true }, { author: seedUser }] },
  });
  await prisma.follow.deleteMany({
    where: { OR: [{ isSeed: true }, { follower: seedUser }, { following: seedUser }] },
  });
  await prisma.interaction.deleteMany({
    where: { OR: [{ isSeed: true }, { fromUser: seedUser }, { toUser: seedUser }] },
  });
  await prisma.supportSkill.deleteMany({
    where: { OR: [{ isSeed: true }, { user: seedUser }] },
  });
  await prisma.user.deleteMany({ where: seedUser });

  for (const tag of tags) {
    await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: {},
      create: { ...tag, isSeed: true },
    });
  }

  if (seededPeople + seededNotes + seededCircles + seededRooms > 0) {
    console.log("Removed example people and their activity. The library stays.");
  }
}

const entry = process.argv[1] ?? "";
if (entry.endsWith("clear-seed.ts") || entry.endsWith("clear-seed.js")) {
  clearExampleCommunity()
    .then(async () => {
      const [users, posts, replies, groups, sessions] = await Promise.all([
        prisma.user.count(),
        prisma.post.count(),
        prisma.reply.count(),
        prisma.supportGroup.count(),
        prisma.listeningSession.count(),
      ]);
      console.log("Passage library and situation labels were left in place.");
      console.log(`Remaining: ${users} people, ${posts} notes, ${replies} replies, ${groups} circles, ${sessions} listening rooms.`);
      await prisma.$disconnect();
    })
    .catch(async (error) => {
      console.error(error);
      await prisma.$disconnect();
      process.exit(1);
    });
}
