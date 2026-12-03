import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { suggestedCircles } from "@/lib/community";
import { identitySelect, presentUser } from "@/lib/identity";
import { joinCircle } from "@/actions/circles";
import { Button } from "@/components/ui/button";

export default async function CirclesPage() {
  const viewer = await getCurrentUser();
  const groups = await prisma.supportGroup.findMany({
    include: {
      tag: true,
      members: { include: { user: { select: identitySelect } } },
      _count: { select: { members: true } },
    },
    orderBy: { createdAt: "asc" },
  });
  const mine = viewer ? groups.filter((group) => group.members.some((member) => member.userId === viewer.id)) : [];
  const suggestions = viewer ? await suggestedCircles(viewer.id) : [];

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Circles</h1>
          <p className="mt-2 text-[15px] text-[#8E8E93]">Anonymous. About 5–12 people.</p>
        </div>
        {viewer ? (
          <Link href="/circles/new" className="inline-flex h-9 items-center rounded-full bg-[#007AFF] px-4 text-[15px] text-white">
            New
          </Link>
        ) : (
          <Link href="/login" className="text-primary">Enter to join a circle</Link>
        )}
      </div>
      <img src="/art/4-circles-header.png" alt="" width={1600} height={900} className="mt-4 h-auto w-full rounded-[18px]" loading="lazy" />

      {viewer && suggestions.length > 0 ? (
        <section className="mt-6">
          <h2 className="font-heading text-2xl">A circle that might fit</h2>
          <div className="mt-3 grid gap-3">
            {suggestions.map((group) => (
              <article key={group.id} className="paper rounded-3xl p-4">
                <h3 className="font-heading text-xl">{group.name}</h3>
                <p className="text-sm text-muted-foreground">{group.tag.label} · {group._count.members} people · {group.cadence}</p>
                <p className="mt-2 text-sm">{group.reason}</p>
                <form action={joinCircle} className="mt-3">
                  <input type="hidden" name="groupId" value={group.id} />
                  <Button type="submit" className="h-10 rounded-full">Join under your quiet name</Button>
                </form>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-8 grid gap-3">
        <h2 className="font-heading text-2xl">{viewer ? "Your circles and others" : "Circles"}</h2>
        {groups.length === 0 ? (
          <div className="py-6 text-center">
            <img src="/art/7-empty-no-circle.png" alt="" width={640} height={480} className="mx-auto h-auto w-52" loading="lazy" />
            <p className="mt-3 text-[15px] text-[#8E8E93]">No circle yet.</p>
          </div>
        ) : null}
        {groups.map((group) => {
          const member = viewer ? group.members.some((item) => item.userId === viewer.id) : false;
          return (
            <article key={group.id} className="paper rounded-3xl p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-2xl">
                    <Link href={`/circles/${group.id}`} className="hover:text-primary">{group.name}</Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {group.tag.label} · {group.cadence} · {group._count.members} people · anonymous
                    {member ? " · you are here" : ""}
                  </p>
                  <p className="mt-2 max-w-xl">{group.intention}</p>
                </div>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                {group.members.slice(0, 8).map((item) => {
                  const person = presentUser(item.user, { forceAlias: true, viewerRegion: viewer?.region });
                  return (
                    <li key={item.userId}>
                      {person.flag} {person.name}{person.far ? " · far away" : ""}
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </section>
      {mine.length === 0 && viewer ? (
        <div className="mt-4 text-center">
          <img src="/art/7-empty-no-circle.png" alt="" width={640} height={480} className="mx-auto h-auto w-44" loading="lazy" />
          <p className="mt-3 text-sm text-muted-foreground">You can join one when you are ready. Nothing expires.</p>
        </div>
      ) : null}
    </div>
  );
}
