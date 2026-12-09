import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { standingFor, isMutualAppreciation } from "@/lib/community";
import { tagBySlug } from "@/config/tags";
import { logout, updatePrivacy } from "@/actions/auth";
import { updateLanguage } from "@/actions/features";
import { languages } from "@/config/languages";
import { toggleFollow } from "@/actions/social";
import { inviteToSession } from "@/actions/sessions";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { LocationSettings } from "@/components/location-controls";
import { clampRadius } from "@/lib/nearby";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Hero, HScroll, PageKicker, PictureCard, SectionTitle } from "@/components/magazine";
import { PlainWordsSetting } from "@/components/plain-words";

export default async function ProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ welcome?: string; invited?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  if (id === "me") {
    const viewer = await getCurrentUser();
    if (!viewer) redirect("/login");
    redirect(`/profile/${viewer.id}`);
  }
  const viewer = await getCurrentUser();
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      ...identitySelect,
      email: true,
      createdAt: true,
      locationEnabled: true,
      areaCell: true,
      nearbyRadiusMiles: true,
    },
  });
  if (!user) notFound();
  const self = viewer?.id === user.id;
  const adminView = Boolean(viewer?.isAdmin);
  const identity = presentUser(user, { forceAlias: !self && !user.shareRealName, viewerRegion: viewer?.region });
  const standing = await standingFor(user.id);
  const [skills, follows, posts, circles, sessions, mutual] = await Promise.all([
    prisma.supportSkill.findMany({ where: { userId: user.id }, orderBy: { score: "desc" } }),
    prisma.follow.findMany({
      where: { followerId: user.id },
      include: { following: { select: identitySelect } },
    }),
    prisma.post.findMany({
      where: { authorId: user.id, hidden: false },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { tags: { include: { tag: true } } },
    }),
    prisma.groupMember.findMany({
      where: { userId: user.id },
      include: { group: { include: { tag: true, _count: { select: { members: true } } } } },
    }),
    viewer && !self
      ? prisma.listeningSession.findMany({ orderBy: { startsAt: "asc" }, take: 6 })
      : Promise.resolve([]),
    viewer && !self ? isMutualAppreciation(viewer.id, user.id) : Promise.resolve(false),
  ]);
  const walking = viewer
    ? await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: viewer.id, followingId: user.id } } })
    : null;
  const interactions = await prisma.interaction.findMany({ where: { fromUserId: user.id } });
  const maxSkill = Math.max(1, ...skills.map((skill) => skill.score));

  return (
    <div className="grid gap-6">
      <PageKicker info="Your quiet name is what others see. Private name and email stay here. Location is optional: we keep a coarse cell, never an exact place, and other people only see the word Nearby. Journal, thanks, and reminders are at the top." />
      {self ? (
        <nav className="grid gap-2" aria-label="Yours">
          <Link href="/journal" className="rounded-[18px] bg-white px-4 py-3">
            <span className="block text-[17px] font-semibold">Journal</span>
            <span className="block text-[13px] text-[#6C6C70]">Private notes, only yours</span>
          </Link>
          <Link href="/thanks" className="rounded-[18px] bg-white px-4 py-3">
            <span className="block text-[17px] font-semibold">Thanks</span>
            <span className="block text-[13px] text-[#6C6C70]">Quiet thanks people sent you</span>
          </Link>
          <Link href="/reminders" className="rounded-[18px] bg-white px-4 py-3">
            <span className="block text-[17px] font-semibold">Reminders</span>
            <span className="block text-[13px] text-[#6C6C70]">A gentle word for the day</span>
          </Link>
        </nav>
      ) : null}
      <Hero src="/art/3-listening-morning.png" kicker="YOU" title={self ? user.alias : identity.name} verse={identity.region || undefined} compact />
      {query.welcome ? <p className="text-[15px] text-[#6E6E73]">You are {user.alias}.</p> : null}
      {query.invited ? <p className="text-[15px] text-[#6E6E73]">Invite sent.</p> : null}
      {self ? (
        <section className="grid gap-3">
          <SectionTitle>Yours</SectionTitle>
          <HScroll>
            <PictureCard href="/journal" src="/art/5-library-header.png" title="Journal" line="Private" />
            <PictureCard href="/thanks" src="/art/1-feed-header.png" title="Thanks" line="Quiet" />
            <PictureCard href="/reminders" src="/art/3-listening-morning.png" title="Reminders" line="Today" />
            <PictureCard href="/help" src="/art/8-signin-hero-no-text.png" title="Help" line="Now" />
            {user.isAdmin || user.isModerator ? <PictureCard href="/admin" src="/art/4-circles-header.png" title="Care" line="Reports" /> : null}
          </HScroll>
        </section>
      ) : null}
      <section className="rounded-[22px] bg-white p-4">
        <div className="flex items-center gap-3">
          <GentleAvatar seed={identity.avatarSeed} name={self ? user.alias : identity.name} size={64} />
          <div>
            <p className="text-[13px] text-[#8E8E93]">{standing.level.name}</p>
            <h1 className="font-display flex items-center gap-1.5 text-[28px] leading-none font-bold tracking-[-0.04em]">
              {self ? user.alias : identity.name}
              {identity.example ? <ExampleBadge /> : null}
            </h1>
            <PlaceLine identity={presentUser(user, { forceAlias: true, viewerRegion: viewer?.region })} compact />
          </div>
        </div>
        {self || adminView ? (
          <p className="mt-3 text-[13px] text-[#8E8E93]">Private name {user.displayName}</p>
        ) : null}
        {self ? (
          <>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-[15px]">
            <Link href="/journal" className="text-[#2C4A7A]">Journal</Link>
            <Link href="/thanks" className="text-[#2C4A7A]">Thanks</Link>
            <Link href="/reminders" className="text-[#2C4A7A]">Reminders</Link>
            <Link href="/help" className="text-[#2C4A7A]">Need help now</Link>
            <Link href="/notifications" className="text-[#2C4A7A]">Notes</Link>
            {user.isAdmin || user.isModerator ? <Link href="/admin" className="text-[#2C4A7A]">Care</Link> : null}
            <form action={logout}><button type="submit" className="text-[#8E8E93]">Leave</button></form>
          </div>
          <form action={updateLanguage} className="mt-4 flex items-center gap-2">
            <label className="text-[13px] text-[#6C6C70]" htmlFor="language">Language</label>
            <select id="language" name="language" defaultValue={user.preferredLanguage} className="h-10 rounded-[12px] bg-[#F2F2F7] px-2 text-[15px]">
              {languages.map((language) => (
                <option key={language.code} value={language.code}>{language.label}</option>
              ))}
            </select>
            <button type="submit" className="text-[15px] text-[#2C4A7A]">Save</button>
          </form>
          <div className="mt-4">
            <PlainWordsSetting tone="ios" />
          </div>
          </>
        ) : null}
        {!self && viewer ? (
          <form action={toggleFollow} className="mt-4">
            <input type="hidden" name="userId" value={user.id} />
            <Button type="submit" className="h-10 rounded-[12px] bg-[#2C4A7A]" variant={walking ? "secondary" : "default"}>
              {walking ? "Walking together" : "Walk with"}
            </Button>
          </form>
        ) : null}
      </section>

      {self ? (
        <LocationSettings
          enabled={user.locationEnabled}
          hasArea={Boolean(user.areaCell)}
          radius={clampRadius(user.nearbyRadiusMiles)}
          notice={query.error === "place" || query.error === "area" ? query.error : null}
        />
      ) : null}

      {mutual && viewer ? (
        <section className="ios-card p-4">
          <h2 className="text-[17px] font-semibold">Listen together</h2>
          <form action={inviteToSession} className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input type="hidden" name="toUserId" value={user.id} />
            <select name="sessionId" className="h-11 rounded-xl border border-input bg-card px-3 text-sm">
              {sessions.map((session) => (
                <option key={session.id} value={session.id}>{session.title}</option>
              ))}
            </select>
            <Button type="submit" className="h-11 rounded-full">Invite to listen</Button>
          </form>
        </section>
      ) : null}

      <section className="ios-card p-4">
        <h2 className="text-[17px] font-semibold">Skills</h2>
        <ul className="mt-3 grid gap-3">
          {skills.length === 0 ? <li className="text-[13px] text-[#8E8E93]">None yet.</li> : null}
          {skills.map((skill) => (
            <li key={skill.tagSlug}>
              <div className="flex justify-between text-[13px]">
                <span>{tagBySlug(skill.tagSlug)?.label ?? skill.tagSlug}</span>
                <span className="text-[#8E8E93]">{skill.score}</span>
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-[#E5E5EA]">
                <div className="h-full bg-[#2C4A7A]" style={{ width: `${Math.max(8, Math.round((skill.score / maxSkill) * 100))}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="ios-card p-4">
        <h2 className="text-[17px] font-semibold">Badges</h2>
        <ul className="mt-3 grid gap-2">
          {standing.badges.length === 0 ? <li className="text-[13px] text-[#8E8E93]">None yet.</li> : null}
          {standing.badges.map((badge) => (
            <li key={badge.id} className="rounded-[12px] bg-[#F2F2F7] px-3 py-2">
              <p className="text-[15px] font-semibold">{badge.name}</p>
              <p className="text-[12px] text-[#8E8E93]">{badge.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ios-card p-4">
        <h2 className="text-[17px] font-semibold">Walking with</h2>
        <ul className="mt-4 grid gap-3">
          {follows.length === 0 ? <li className="text-[13px] text-[#8E8E93]">None yet.</li> : null}
          {follows.map((follow) => {
            const person = presentUser(follow.following, { forceAlias: true, viewerRegion: viewer?.region ?? user.region });
            const shared = interactions
              .filter((item) => item.toUserId === follow.followingId)
              .sort((a, b) => b.weight - a.weight)[0];
            return (
              <li key={follow.followingId} className="flex items-center justify-between gap-3">
                <Link href={`/profile/${follow.followingId}`} className="flex items-center gap-3">
                  <GentleAvatar seed={person.avatarSeed} name={person.name} size={36} />
                  <span>
                    <span className="block">{person.name}</span>
                    <PlaceLine identity={person} />
                    {shared ? <span className="text-[12px] text-[#8E8E93]">{tagBySlug(shared.tagSlug)?.label}</span> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ios-card p-4">
        <h2 className="text-[17px] font-semibold">Circles</h2>
        <ul className="mt-2 grid gap-2">
          {circles.length === 0 ? (
            <li className="py-2 text-center">
              <img src="/art/7-empty-no-circle.png" alt="" width={640} height={480} className="mx-auto h-auto w-40" loading="lazy" />
              <p className="mt-2 text-[13px] text-[#8E8E93]">None yet.</p>
            </li>
          ) : null}
          {circles.map((membership) => (
            <li key={membership.groupId}>
              <Link href={`/circles/${membership.groupId}`} className="hover:text-primary">
                {membership.group.name}
              </Link>
              <span className="ml-2 text-[13px] text-[#8E8E93]">
                {membership.group.tag.label} · {membership.group._count.members} people · anonymous
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-2">
        <h2 className="text-[17px] font-semibold">Notes</h2>
        {posts.map((post) => (
          <Link key={post.id} href={`/post/${post.id}`} className="ios-card block p-4">
            <p>{post.summary}</p>
            <p className="mt-2 text-xs text-muted-foreground">{post.tags.map((tag) => tag.tag.label).join(" · ")}</p>
          </Link>
        ))}
      </section>

      {self ? (
        <section className="ios-card p-4">
          <h2 className="text-[17px] font-semibold">Privacy</h2>
          <form action={updatePrivacy} className="mt-3 grid gap-3">
            <label className="text-sm">
              Quiet name
              <Input name="alias" defaultValue={user.alias} className="mt-1 h-11" />
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" name="shareRealName" value="1" defaultChecked={user.shareRealName} className="mt-1" />
              <span>Show my private name</span>
            </label>
            {query.error === "alias" ? <p className="text-[13px] text-[#FF3B30]">Name taken.</p> : null}
            <Button type="submit" className="h-11 w-fit rounded-[12px] bg-[#2C4A7A]">Save</Button>
          </form>
          <div className="mt-4 flex gap-2">
            <p className="text-[13px] text-[#8E8E93]">{standing.points} points</p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
