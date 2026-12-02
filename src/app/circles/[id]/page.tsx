import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { doings, moods, tagBySlug } from "@/config/tags";
import { currentPeriod, describeStreak, type Cadence } from "@/lib/periods";
import { suggestPassages } from "@/lib/passages";
import { circleMessages } from "@/lib/live";
import { checkIn, createGoal, joinCircle, leaveCircle } from "@/actions/circles";
import { startCircleReading } from "@/actions/sessions";
import { GentleAvatar, PlaceLine } from "@/components/identity";
import { CircleChat } from "@/components/circle-chat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function CirclePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ welcome?: string; error?: string; noted?: string }>;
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

  return (
    <div className="grid gap-5">
      {query.welcome ? <p className="rounded-2xl bg-secondary px-4 py-3 text-sm">Welcome back. Today counts. The days in between are not a verdict.</p> : null}
      {query.noted ? <p className="rounded-2xl bg-secondary px-4 py-3 text-sm">You already set a note down for this stretch. That is enough.</p> : null}
      {query.error === "full" ? <p className="rounded-2xl bg-accent px-4 py-3 text-sm">This circle is full enough to stay small. You could begin another.</p> : null}

      <section className="paper rounded-3xl p-5">
        <p className="text-sm text-primary">{group.tag.label} · {group.cadence} · anonymous circle</p>
        <h1 className="mt-1 font-heading text-4xl">{group.name}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{group.intention}</p>
        <p className="mt-2 text-sm text-muted-foreground">{group.members.length} people, from more than one part of the world. No one here sees a real name or a city.</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {group.members.map((item) => {
            const person = presentUser(item.user, { forceAlias: true, viewerRegion: viewer?.region });
            return (
              <li key={item.userId}>
                <Link href={`/profile/${item.userId}`} className="flex items-center gap-2 rounded-full bg-secondary py-1 pr-3 pl-1 text-sm">
                  <GentleAvatar seed={person.avatarSeed} size={28} />
                  {person.flag} {person.name}{person.far ? " · far" : ""}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {live ? (
            <Link href={`/sessions/${live.id}`} className="inline-flex h-11 items-center rounded-full bg-primary px-4 text-sm text-primary-foreground">
              The circle is listening
            </Link>
          ) : member ? (
            <form action={startCircleReading}>
              <input type="hidden" name="groupId" value={group.id} />
              <Button type="submit" className="h-11 rounded-full">Listen together</Button>
            </form>
          ) : null}
          {!member && viewer && group.members.length < 12 ? (
            <form action={joinCircle}>
              <input type="hidden" name="groupId" value={group.id} />
              <Button type="submit" variant="secondary" className="h-11 rounded-full">Join under your quiet name</Button>
            </form>
          ) : null}
        </div>
      </section>

      {member && partnerIdentity ? (
        <section className="paper rounded-3xl p-5">
          <h2 className="font-heading text-2xl">Your accountability partner</h2>
          <div className="mt-3 flex items-center gap-3">
            <GentleAvatar seed={partnerIdentity.avatarSeed} size={48} />
            <div>
              <p className="font-medium">{partnerIdentity.name}</p>
              <PlaceLine identity={partnerIdentity} />
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">You can encourage each other. Missing a day is not a falling away.</p>
        </section>
      ) : member ? (
        <section className="paper rounded-3xl p-5">
          <h2 className="font-heading text-2xl">A partner, when there is one</h2>
          <p className="mt-2 text-sm text-muted-foreground">A partner appears when someone else in the circle is also unpaired. There is no need to ask.</p>
        </section>
      ) : null}

      <section className="grid gap-3">
        <h2 className="font-heading text-2xl">Goals and check-ins</h2>
        {group.goals.map((goal) => {
          const cadence = (goal.cadence === "weekly" ? "weekly" : "daily") as Cadence;
          const period = currentPeriod(cadence);
          const today = goal.checkIns.find((check) => check.periodKey === period);
          const streak = describeStreak(goal.checkIns.map((check) => check.periodKey), cadence, Boolean(today?.welcomed));
          const who = presentUser(goal.user, { forceAlias: true, viewerRegion: viewer?.region });
          const latest = [...goal.checkIns].sort((a, b) => b.periodKey.localeCompare(a.periodKey))[0];
          const mine = viewer?.id === goal.userId;
          return (
            <article key={goal.id} className="paper rounded-3xl p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">{who.flag} {who.name}{who.far ? " · from far away" : ""}</p>
                  <h3 className="font-heading text-2xl">{goal.title}</h3>
                  <p className={`mt-1 text-sm ${streak.tone === "welcome" ? "text-primary" : "text-muted-foreground"}`}>{streak.label}</p>
                </div>
                <p className="text-xs text-muted-foreground">{cadence}</p>
              </div>
              {latest ? (
                <p className="mt-3 text-sm leading-relaxed">
                  <span className="text-muted-foreground">{latest.mood} · {doings.find((item) => item.id === latest.doing)?.label ?? latest.doing}. </span>
                  {latest.note}
                  {latest.welcomed ? " Welcome back." : ""}
                </p>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">No note yet. Whenever they are ready.</p>
              )}
              {mine && !today ? (
                <form action={checkIn} className="mt-4 grid gap-3 rounded-2xl bg-secondary/50 p-3">
                  <input type="hidden" name="goalId" value={goal.id} />
                  <p className="text-sm">How are you doing in this stretch?</p>
                  <div className="flex flex-wrap gap-2">
                    {moods.map((mood) => (
                      <label key={mood} className="rounded-full bg-card px-3 py-1.5 text-sm">
                        <input type="radio" name="mood" value={mood} required className="mr-1" />
                        {mood}
                      </label>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {doings.map((doing) => (
                      <label key={doing.id} className="rounded-full bg-card px-3 py-1.5 text-sm">
                        <input type="radio" name="doing" value={doing.id} required className="mr-1" />
                        {doing.label}
                      </label>
                    ))}
                  </div>
                  <textarea name="note" maxLength={400} placeholder="A short note, if you want one" className="min-h-20 rounded-2xl border border-input bg-card px-3 py-2 text-sm" />
                  <Button type="submit" className="h-11 w-fit rounded-full">Set this down</Button>
                </form>
              ) : null}
              {mine && today ? <p className="mt-3 text-sm text-primary">You have already checked in. That is enough for now.</p> : null}
            </article>
          );
        })}
      </section>

      {member && nudgeIdentity ? (
        <section className="rounded-3xl border border-primary/20 bg-secondary/40 p-4">
          <h2 className="font-heading text-xl">A gentle opening</h2>
          <p className="mt-1 text-sm">
            {nudgeIdentity.name} has not set a note down yet. If you have a kind word or a passage, it can wait here for them. Nothing is required of them.
          </p>
        </section>
      ) : null}

      {member ? (
        <>
          <CircleChat
            groupId={group.id}
            initialMessages={messages}
            passages={passages}
            about={nudgeIdentity && nudge ? { userId: nudge.userId, name: nudgeIdentity.name } : null}
          />
          <section className="paper rounded-3xl p-5">
            <h2 className="font-heading text-2xl">Add a goal</h2>
            <p className="mt-1 text-sm text-muted-foreground">Something small enough to return to. Examples live in the circle already: a sober stretch, a daily prayer, a morning walk.</p>
            <form action={createGoal} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input type="hidden" name="groupId" value={group.id} />
              <Input name="title" required minLength={3} maxLength={80} placeholder="Pray daily" className="h-11" />
              <select name="cadence" defaultValue={group.cadence} className="h-11 rounded-xl border border-input bg-card px-3 text-sm">
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
              <Button type="submit" className="h-11 rounded-full">Add</Button>
            </form>
            {query.error === "goals" ? <p className="mt-2 text-sm text-muted-foreground">Four active goals is already a lot. You can rest with the ones you have.</p> : null}
          </section>
          <form action={leaveCircle}>
            <input type="hidden" name="groupId" value={group.id} />
            <button type="submit" className="text-sm text-muted-foreground underline-offset-4 hover:underline">Step back from this circle</button>
          </form>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Check-ins, the partner pairing, and the conversation are inside the circle. {tagBySlug(group.tagSlug)?.description}
        </p>
      )}
    </div>
  );
}
