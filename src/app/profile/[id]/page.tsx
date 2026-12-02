import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { standingFor, isMutualAppreciation } from "@/lib/community";
import { tagBySlug } from "@/config/tags";
import { updatePrivacy } from "@/actions/auth";
import { toggleFollow } from "@/actions/social";
import { inviteToSession } from "@/actions/sessions";
import { GentleAvatar, PlaceLine } from "@/components/identity";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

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
  const user = await prisma.user.findUnique({ where: { id }, select: { ...identitySelect, email: true, createdAt: true } });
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
    <div className="grid gap-5">
      {query.welcome ? <p className="rounded-2xl bg-secondary px-4 py-3 text-sm">You are in. People will know you as {user.alias}.</p> : null}
      {query.invited ? <p className="rounded-2xl bg-secondary px-4 py-3 text-sm">The invitation is with them. They can leave it for another day.</p> : null}
      <section className="paper rounded-3xl p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <GentleAvatar seed={identity.avatarSeed} size={72} />
          <div>
            <p className="text-sm text-muted-foreground">{standing.level.name}</p>
            <h1 className="font-heading text-4xl">{self ? user.alias : identity.name}</h1>
            <PlaceLine identity={presentUser(user, { forceAlias: true, viewerRegion: viewer?.region })} />
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">{standing.level.blurb}</p>
          </div>
        </div>
        {self || adminView ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Private name: {user.displayName}. {self ? "Only you and caretakers see this." : "Visible because you are a caretaker."} Email stays off other people’s screens.
          </p>
        ) : null}
        {!self && viewer ? (
          <form action={toggleFollow} className="mt-4">
            <input type="hidden" name="userId" value={user.id} />
            <Button type="submit" className="h-11 rounded-full" variant={walking ? "secondary" : "default"}>
              {walking ? "Walking together" : "Walk with them"}
            </Button>
          </form>
        ) : null}
      </section>

      {mutual && viewer ? (
        <section className="paper rounded-3xl p-5">
          <h2 className="font-heading text-2xl">You have been a help to each other</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            If you want, you can sit in a listening room together. {identity.far ? "You are far apart, and that is welcome." : "There is no hurry."}
          </p>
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

      <section className="paper rounded-3xl p-5">
        <h2 className="font-heading text-2xl">Support skills</h2>
        <p className="mt-1 text-sm text-muted-foreground">These grow when replies are received kindly. They are not a contest.</p>
        <ul className="mt-4 grid gap-3">
          {skills.length === 0 ? <li className="text-sm text-muted-foreground">No skills recorded yet. Showing up still counts.</li> : null}
          {skills.map((skill) => (
            <li key={skill.tagSlug}>
              <div className="flex justify-between text-sm">
                <span>{tagBySlug(skill.tagSlug)?.label ?? skill.tagSlug}</span>
                <span className="text-muted-foreground">{skill.score}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary/80" style={{ width: `${Math.max(8, Math.round((skill.score / maxSkill) * 100))}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="paper rounded-3xl p-5">
        <h2 className="font-heading text-2xl">Badges</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {standing.badges.length === 0 ? <li className="text-sm text-muted-foreground">Badges appear as you participate. None are overdue.</li> : null}
          {standing.badges.map((badge) => (
            <li key={badge.id} className="rounded-2xl bg-secondary/70 p-3">
              <p className="font-medium">{badge.name}</p>
              <p className="text-sm text-muted-foreground">{badge.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="paper rounded-3xl p-5">
        <h2 className="font-heading text-2xl">Walking with</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {self ? "People you keep close, at a gentle pace." : "People they keep close, at a gentle pace."}
        </p>
        <ul className="mt-4 grid gap-3">
          {follows.length === 0 ? <li className="text-sm text-muted-foreground">No one added yet.</li> : null}
          {follows.map((follow) => {
            const person = presentUser(follow.following, { forceAlias: true, viewerRegion: viewer?.region ?? user.region });
            const shared = interactions
              .filter((item) => item.toUserId === follow.followingId)
              .sort((a, b) => b.weight - a.weight)[0];
            return (
              <li key={follow.followingId} className="flex items-center justify-between gap-3">
                <Link href={`/profile/${follow.followingId}`} className="flex items-center gap-3 hover:text-primary">
                  <GentleAvatar seed={person.avatarSeed} size={36} />
                  <span>
                    <span className="block">{person.name}</span>
                    <PlaceLine identity={person} />
                    {shared ? <span className="text-xs text-muted-foreground">Often around {tagBySlug(shared.tagSlug)?.label.toLowerCase()}</span> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="paper rounded-3xl p-5">
        <h2 className="font-heading text-2xl">Circles</h2>
        <ul className="mt-3 grid gap-2">
          {circles.length === 0 ? <li className="text-sm text-muted-foreground">Not in a circle yet.</li> : null}
          {circles.map((membership) => (
            <li key={membership.groupId}>
              <Link href={`/circles/${membership.groupId}`} className="hover:text-primary">
                {membership.group.name}
              </Link>
              <span className="ml-2 text-sm text-muted-foreground">
                {membership.group.tag.label} · {membership.group._count.members} people · anonymous
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3">
        <h2 className="font-heading text-2xl">Notes</h2>
        {posts.map((post) => (
          <Link key={post.id} href={`/post/${post.id}`} className="paper block rounded-3xl p-4 hover:text-primary">
            <p>{post.summary}</p>
            <p className="mt-2 text-xs text-muted-foreground">{post.tags.map((tag) => tag.tag.label).join(" · ")}</p>
          </Link>
        ))}
      </section>

      {self ? (
        <section className="paper rounded-3xl p-5">
          <h2 className="font-heading text-2xl">Your privacy</h2>
          <p className="mt-1 text-sm text-muted-foreground">The quiet name is what the community sees. A region may show. A city never does.</p>
          <form action={updatePrivacy} className="mt-3 grid gap-3">
            <label className="text-sm">
              Quiet name
              <Input name="alias" defaultValue={user.alias} className="mt-1 h-11" />
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" name="shareRealName" value="1" defaultChecked={user.shareRealName} className="mt-1" />
              <span>Also show my private name. Leave this off to stay anonymous.</span>
            </label>
            {query.error === "alias" ? <p className="text-sm text-destructive">That quiet name is already held. Try another.</p> : null}
            <Button type="submit" className="h-11 w-fit rounded-full">Save</Button>
          </form>
          <div className="mt-4 flex gap-2">
            <Badge variant="outline">{standing.points} gentle points</Badge>
          </div>
        </section>
      ) : null}
    </div>
  );
}
