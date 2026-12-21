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
import { Hero, PageKicker, SectionTitle } from "@/components/magazine";
import { PlainWordsSetting } from "@/components/plain-words";
import { LegalLinks } from "@/components/legal-links";
import { DeleteAccount } from "@/components/delete-account";
import { blockedAuthorIds } from "@/lib/blocks";
import { unblockUser } from "@/actions/social";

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
  const blockedIds = await blockedAuthorIds(viewer?.id);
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
  const viewerBlocked = !self && blockedIds.includes(user.id);
  const adminView = Boolean(viewer?.isAdmin);
  const identity = presentUser(user, { forceAlias: !self && !user.shareRealName, viewerRegion: viewer?.region });
  const standing = await standingFor(user.id);
  const [skills, follows, posts, circles, sessions, mutual] = await Promise.all([
    prisma.supportSkill.findMany({ where: { userId: user.id }, orderBy: { score: "desc" } }),
    prisma.follow.findMany({
      where: { followerId: user.id },
      include: { following: { select: identitySelect } },
    }),
    viewerBlocked
      ? Promise.resolve([])
      : prisma.post.findMany({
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
  const blockedPeople = self
    ? await prisma.block.findMany({
        where: { blockerId: user.id },
        orderBy: { createdAt: "desc" },
        include: { blocked: { select: identitySelect } },
      })
    : [];
  const walking = viewer
    ? await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: viewer.id, followingId: user.id } } })
    : null;
  const interactions = await prisma.interaction.findMany({ where: { fromUserId: user.id } });
  const maxSkill = Math.max(1, ...skills.map((skill) => skill.score));

  return (
    <div className="grid gap-6">
      <PageKicker info="Your quiet name is what others see. Private name and email stay here. Location is optional: we keep a coarse cell, never an exact place, and other people only see the word Nearby." />
      <Hero src="/art/3-listening-morning.png" kicker="YOU" title={self ? user.alias : identity.name} verse={identity.region || undefined} compact />
      {query.welcome ? <p className="text-[15px] text-[#6E6E73]">You are {user.alias}.</p> : null}
      {self ? (
        <section className="ios-card p-4" id="account">
          <h2 className="text-[17px] font-semibold">Your account</h2>
          <div className="mt-3">
            <h3 className="text-[15px] font-semibold">Blocked users</h3>
            {blockedPeople.length === 0 ? (
              <p className="mt-1 text-[13px] text-[#8E8E93]">You have not blocked anyone.</p>
            ) : (
              <ul className="mt-2 grid gap-2">
                {blockedPeople.map((row) => {
                  const person = presentUser(row.blocked, { forceAlias: true, viewerRegion: viewer?.region });
                  return (
                    <li key={row.blockedId} className="flex items-center justify-between gap-3">
                      <span className="text-[15px]">{person.name}</span>
                      <form action={unblockUser}>
                        <input type="hidden" name="userId" value={row.blockedId} />
                        <button type="submit" className="text-[15px] text-[#2C4A7A]">Unblock</button>
                      </form>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div className="mt-4">
            <h3 className="text-[15px] font-semibold">Legal and support</h3>
            <div className="mt-2">
              <LegalLinks />
            </div>
          </div>
          <div className="mt-4 border-t border-[rgba(60,60,67,0.12)] pt-3">
            {query.error === "delete" ? <p className="mb-2 text-[13px] text-[#8E3B3B]">The deletion was not confirmed.</p> : null}
            <DeleteAccount />
          </div>
        </section>
      ) : null}
      {viewerBlocked ? <p className="text-[15px] text-[#6E6E73]">You blocked this quiet name. Their notes stay hidden.</p> : null}
      {query.invited ? <p className="text-[15px] text-[#6E6E73]">Invite sent.</p> : null}
      {self ? (
        <section className="grid gap-3">
          <SectionTitle>Yours</SectionTitle>
          <nav className="grid gap-2" aria-label="Yours">
            {[
              { href: "/journal", src: "/art/5-library-header.png", title: "Journal", line: "Private notes, only yours" },
              { href: "/thanks", src: "/art/1-feed-header.png", title: "Thanks", line: "Quiet thanks people sent you" },
              { href: "/reminders", src: "/art/3-listening-morning.png", title: "Reminders", line: "A gentle word for the day" },
              { href: "/help", src: "/art/8-signin-hero-no-text.png", title: "Help", line: "If you need someone now" },
              ...(user.isAdmin || user.isModerator ? [{ href: "/admin", src: "/art/4-circles-header.png", title: "Care", line: "Reports for caretakers" }] : []),
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-[18px] bg-white p-2 pr-4">
                <img src={item.src} alt="" className="h-14 w-16 shrink-0 rounded-[14px] object-cover object-[center_62%]" />
                <span>
                  <span className="block text-[17px] font-semibold">{item.title}</span>
                  <span className="block text-[13px] text-[#6C6C70]">{item.line}</span>
                </span>
              </Link>
            ))}
          </nav>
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
            <Link href="/notifications" className="text-[#2C4A7A]">Notes</Link>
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

      {mutual && viewer && sessions.length > 0 ? (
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
          {skills.length === 0 ? <li className="text-[13px] text-[#8E8E93]">None yet. They grow quietly as you sit with people.</li> : null}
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
          {standing.badges.length === 0 ? <li className="text-[13px] text-[#8E8E93]">None yet. There is no hurry.</li> : null}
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
          {follows.length === 0 ? <li className="text-[13px] text-[#8E8E93]">None yet. When you walk with someone, they will be listed here.</li> : null}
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
              <p className="mt-2 text-[13px] text-[#8E8E93]">No circle yet. One can wait until you want it.</p>
            </li>
          ) : null}
          {circles.map((membership) => (
            <li key={membership.groupId}>
              <Link href={`/circles/${membership.groupId}`} className="hover:text-primary">
                {membership.group.name}
              </Link>
              <span className="ml-2 text-[13px] text-[#8E8E93]">
                {membership.group.tag.label} · {membership.group._count.members} {membership.group._count.members === 1 ? "person" : "people"} · anonymous
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-2">
        <h2 className="text-[17px] font-semibold">Notes</h2>
        {posts.length === 0 ? <p className="text-[13px] text-[#8E8E93]">No notes yet. A private journal is here whenever you want it.</p> : null}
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
