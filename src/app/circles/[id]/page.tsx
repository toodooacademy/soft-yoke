import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { doings, moods, tagBySlug } from "@/config/tags";
import { currentPeriod, previousPeriod, describeStreak, type Cadence } from "@/lib/periods";
import { suggestPassages } from "@/lib/passages";
import { circleMessages } from "@/lib/live";
import { checkIn, createGoal, joinCircle, leaveCircle, thinkOfPartner } from "@/actions/circles";
import { joinGroupPlan } from "@/actions/features";
import { planBySlug, readingPlans } from "@/config/plans";
import { startCircleReading } from "@/actions/sessions";
import { GentleAvatar, PlaceLine } from "@/components/identity";
import { CircleChat } from "@/components/circle-chat";
import { Button } from "@/components/ui/button";
import { QuietToast } from "@/components/quiet-toast";
import { Hero, PageKicker } from "@/components/magazine";
import { Input } from "@/components/ui/input";

export default async function CirclePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ welcome?: string; error?: string; noted?: string; thought?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const viewer = await getCurrentUser();
  const group = await prisma.supportGroup.findUnique({
    where: { id },
    include: {
      tag: true,
      members: { include: { user: { select: identitySelect } } },
      goals: { include: { checkIns: true, user: { select: identitySelect } }, orderBy: { createdAt: "asc" } },
      pairs: true,
      plan: true,
      sessions: { orderBy: { createdAt: "desc" }, take: 3 },
    },
  });
  if (!group) notFound();
  const member = viewer ? group.members.some((item) => item.userId === viewer.id) : false;
  const passages = member
    ? suggestPassages(
        (await prisma.passage.findMany({ include: { tags: true } })).map((passage) => ({
          id: passage.id,
          reference: passage.reference,
          text: passage.text,
          plain: passage.plainText,
          plainNote: passage.plainNote,
          tags: passage.tags.map((tag) => tag.tagSlug),
        })),
        [group.tagSlug],
        group.intention,
        4,
      )
    : [];
  const messages = member ? await circleMessages(group.id, viewer) : [];
  const live = group.sessions.find((session) => session.liveStartedAt);
  const pair = viewer
    ? group.pairs.find((item) => item.userAId === viewer.id || item.userBId === viewer.id)
    : undefined;
  const partnerId = pair ? (pair.userAId === viewer?.id ? pair.userBId : pair.userAId) : null;
  const partner = group.members.find((item) => item.userId === partnerId)?.user ?? null;
  const partnerIdentity = partner ? presentUser(partner, { forceAlias: true, viewerRegion: viewer?.region }) : null;

  const waiting = group.members.filter((item) => {
    const goals = group.goals.filter((goal) => goal.userId === item.userId && goal.active);
    if (!goals.length) return false;
    return goals.every((goal) => {
      const cadence = (goal.cadence === "weekly" ? "weekly" : "daily") as Cadence;
      return !goal.checkIns.some((check) => check.periodKey === currentPeriod(cadence));
    });
  });
  const nudge = waiting.find((item) => item.userId !== viewer?.id) ?? null;
  const nudgeIdentity = nudge ? presentUser(nudge.user, { forceAlias: true, viewerRegion: viewer?.region }) : null;

  function missedClosedDay(checkIns: { periodKey: string }[], cadence: Cadence) {
    const previous = previousPeriod(cadence, currentPeriod(cadence));
    const hasPrevious = checkIns.some((check) => check.periodKey === previous);
    const hasOlder = checkIns.some((check) => check.periodKey < previous);
    return !hasPrevious && hasOlder;
  }
  const partnerMissed = partnerId
    ? group.goals.some((goal) => goal.userId === partnerId && missedClosedDay(goal.checkIns, goal.cadence === "weekly" ? "weekly" : "daily"))
    : false;
  const selfMissed = viewer
    ? group.goals.some((goal) => goal.userId === viewer.id && missedClosedDay(goal.checkIns, goal.cadence === "weekly" ? "weekly" : "daily"))
    : false;
  const thought = viewer
    ? await prisma.notification.findFirst({
        where: { userId: viewer.id, kind: "thinking", href: `/circles/${group.id}` },
        orderBy: { createdAt: "desc" },
      })
    : null;

  const openGoal = group.goals.find((goal) => {
    if (!viewer || goal.userId !== viewer.id) return false;
    const cadence = (goal.cadence === "weekly" ? "weekly" : "daily") as Cadence;
    return !goal.checkIns.some((check) => check.periodKey === currentPeriod(cadence));
  });

  return (
    <div className="pb-16">
      <div className="frost sticky top-0 z-30 -mx-5 mb-4 flex h-12 items-center justify-between border-b border-[rgba(60,60,67,0.12)] px-5">
        <Link href="/circles" className="text-[17px] text-[#2C4A7A]">‹ Circles</Link>
        <span className="text-[15px] text-[#8E8E93]">Anonymous</span>
      </div>
      <QuietToast message={query.welcome ? "Welcome back. We are glad you are here." : query.thought ? "Your quiet tap is with them." : null} />
      {query.noted ? <p className="mb-3 text-[13px] text-[#8E8E93]">Already checked in.</p> : null}
      {query.error === "full" ? <p className="mb-3 text-[13px] text-[#8E8E93]">This circle is full.</p> : null}
      <PageKicker info={`${group.intention} Missing a day is not a verdict. Check-ins, goals, and a partner live in this circle.`} />
      <Hero src="/art/4-circles-header.png" kicker={group.cadence.toUpperCase()} title={group.name} />
      <section className="ios-card mt-4 p-4">
        <h2 className="text-[17px] font-semibold">Reading together</h2>
        {group.plan ? (
          <p className="mt-1 text-[15px] text-[#6C6C70]">
            This circle is reading {planBySlug(group.plan.planSlug)?.title ?? "a plan"}. One day at a time, if you want.
          </p>
        ) : (
          <p className="mt-1 text-[15px] text-[#6C6C70]">A circle can share a short reading plan. No one is behind.</p>
        )}
        {group.plan ? (
          <Link href={`/library/plans/${group.plan.planSlug}`} className="mt-2 inline-block text-[15px] text-[#2C4A7A]">Open the plan</Link>
        ) : null}
        {member ? (
          <form action={joinGroupPlan} className="mt-3 flex flex-wrap items-center gap-2">
            <input type="hidden" name="groupId" value={group.id} />
            <select name="plan" defaultValue={group.plan?.planSlug ?? "hope"} className="h-10 rounded-[12px] bg-[#F2F2F7] px-2 text-[15px]">
              {readingPlans.map((plan) => (
                <option key={plan.slug} value={plan.slug}>{plan.title}</option>
              ))}
            </select>
            <button type="submit" className="text-[15px] text-[#2C4A7A]">{group.plan ? "Change plan" : "Read this together"}</button>
          </form>
        ) : null}
      </section>
      <div className="mt-4 flex">
        {group.members.map((item, index) => {
          const person = presentUser(item.user, { forceAlias: true, viewerRegion: viewer?.region });
          return (
            <Link key={item.userId} href={`/profile/${item.userId}`} className="relative" style={{ marginLeft: index ? -10 : 0, zIndex: group.members.length - index }}>
              <GentleAvatar seed={person.avatarSeed} name={person.name} size={36} ring />
            </Link>
          );
        })}
      </div>
      <div className="mt-4 flex gap-2">
        {live ? (
          <Link href={`/sessions/${live.id}`} className="inline-flex h-9 items-center rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">Listening</Link>
        ) : member ? (
          <form action={startCircleReading}>
            <input type="hidden" name="groupId" value={group.id} />
            <Button type="submit" className="h-9 rounded-full bg-[#2C4A7A]">Listen together</Button>
          </form>
        ) : null}
        {!member && viewer && group.members.length < 12 ? (
          <form action={joinCircle}>
            <input type="hidden" name="groupId" value={group.id} />
            <Button type="submit" className="h-9 rounded-full bg-[#2C4A7A]">Join</Button>
          </form>
        ) : null}
      </div>

      {member ? (
        <section className="ios-card mt-4 p-4">
          <h2 className="text-[15px] font-semibold">Accountability partner</h2>
          {partnerIdentity ? (
            <div className="mt-3 flex items-center gap-3">
              <GentleAvatar seed={partnerIdentity.avatarSeed} name={partnerIdentity.name} size={36} />
              <div>
                <p className="text-[15px] font-semibold">{partnerIdentity.name}</p>
                <PlaceLine identity={partnerIdentity} compact />
              </div>
            </div>
          ) : (
            <p className="mt-2 text-[13px] text-[#8E8E93]">A partner appears when someone else is unpaired.</p>
          )}
          {partnerIdentity ? (
            <form action={thinkOfPartner} className="mt-3">
              <input type="hidden" name="groupId" value={group.id} />
              <button type="submit" className="h-10 rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">Thinking of you</button>
            </form>
          ) : null}
          {thought ? <p className="mt-3 text-[14px] leading-snug text-[#3F362C]">{thought.title}. Nothing is asked of you.</p> : null}
          {partnerMissed && partnerIdentity ? (
            <div className="mt-3 rounded-[12px] bg-[#F4EFE4] p-3 text-[14px] leading-snug">
              <p>{partnerIdentity.name} missed a check-in day. If you wish, a quiet hello is enough.</p>
              <p className="mt-2">For them, the door stays kind: welcome back. A missed day is not a scolding.</p>
            </div>
          ) : null}
          {selfMissed ? (
            <p className="mt-3 text-[14px] leading-snug text-[#3F362C]">Welcome back. Missing a day changes nothing. You can begin again whenever you like.</p>
          ) : null}
        </section>
      ) : null}

      <section className="ios-card mt-3 overflow-hidden">
        <h2 className="px-4 pt-4 text-[15px] font-semibold">Goals and check-ins</h2>
        {group.goals.map((goal) => {
          const cadence = (goal.cadence === "weekly" ? "weekly" : "daily") as Cadence;
          const period = currentPeriod(cadence);
          const today = goal.checkIns.find((check) => check.periodKey === period);
          const streak = describeStreak(goal.checkIns.map((check) => check.periodKey), cadence, Boolean(today?.welcomed));
          const who = presentUser(goal.user, { forceAlias: true, viewerRegion: viewer?.region });
          const latest = [...goal.checkIns].sort((a, b) => b.periodKey.localeCompare(a.periodKey))[0];
          const mine = viewer?.id === goal.userId;
          return (
            <article key={goal.id} className="border-t border-[rgba(60,60,67,0.12)] px-4 py-3">
              <p className="text-[12px] text-[#8E8E93]">{who.name}{who.far ? " · far away" : ""}</p>
              <h3 className="text-[17px] font-semibold" style={{ fontWeight: 650 }}>{goal.title}</h3>
              <p className="text-[15px] text-[#6E6E73]">{streak.label}</p>
              {latest ? (
                <p className="mt-1 text-[13px] text-[#8E8E93]">{latest.note}</p>
              ) : (
                <p className="mt-1 text-[13px] text-[#8E8E93]">No note yet.</p>
              )}
              {mine && !today ? (
                <form id={goal.id === openGoal?.id ? "circle-checkin" : undefined} action={checkIn} className="mt-3 grid gap-2">
                  <input type="hidden" name="goalId" value={goal.id} />
                  <div className="flex flex-wrap gap-1.5">
                    {moods.map((mood) => (
                      <label key={mood} className="rounded-full bg-[#F2F2F7] px-2.5 py-1 text-[13px]">
                        <input type="radio" name="mood" value={mood} required className="mr-1" />
                        {mood}
                      </label>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {doings.map((doing) => (
                      <label key={doing.id} className="rounded-full bg-[#F2F2F7] px-2.5 py-1 text-[13px]">
                        <input type="radio" name="doing" value={doing.id} required className="mr-1" />
                        {doing.label}
                      </label>
                    ))}
                  </div>
                  <textarea name="note" maxLength={400} placeholder="A short note" className="min-h-16 rounded-[12px] bg-[#F2F2F7] px-3 py-2 text-[15px]" />
                </form>
              ) : null}
            </article>
          );
        })}
      </section>

      {member && nudgeIdentity ? (
        <p className="mt-3 text-[13px] text-[#6C6C70]">{nudgeIdentity.name} has no note yet. A kind word can wait for them.</p>
      ) : null}

      {member ? (
        <>
          <CircleChat
            groupId={group.id}
            initialMessages={messages}
            passages={passages}
            about={nudgeIdentity && nudge ? { userId: nudge.userId, name: nudgeIdentity.name } : null}
          />
          <form action={createGoal} className="mt-3 flex gap-2">
            <input type="hidden" name="groupId" value={group.id} />
            <Input name="title" required minLength={3} maxLength={80} placeholder="New goal" className="h-11 bg-white" />
            <select name="cadence" defaultValue={group.cadence} className="h-11 rounded-[12px] bg-white px-2 text-[15px]">
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
            <Button type="submit" className="h-11 rounded-[12px] bg-[#2C4A7A]">Add</Button>
          </form>
          {query.error === "goals" ? <p className="mt-2 text-[13px] text-[#8E8E93]">Four goals is enough.</p> : null}
          <form action={leaveCircle} className="mt-4">
            <input type="hidden" name="groupId" value={group.id} />
            <button type="submit" className="text-[13px] text-[#8E8E93]">Leave circle</button>
          </form>
        </>
      ) : (
        <p className="mt-4 text-[13px] text-[#8E8E93]">Join to see check-ins. {tagBySlug(group.tagSlug)?.label}</p>
      )}
      {member && openGoal ? (
        <button form="circle-checkin" type="submit" className="mt-4 h-11 w-full rounded-[12px] bg-[#2C4A7A] text-[17px] font-semibold text-white">
          Check in
        </button>
      ) : null}
    </div>
  );
}
