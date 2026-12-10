import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { suggestedCircles } from "@/lib/community";
import { identitySelect } from "@/lib/identity";
import { joinCircle } from "@/actions/circles";
import { Button } from "@/components/ui/button";
import { Hero, HScroll, PageKicker, PictureCard, SectionTitle } from "@/components/magazine";
import { artStrip } from "@/components/magazine-art";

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
    <div className="grid gap-6">
      <PageKicker info="Circles hold about 5 to 12 people under quiet names. A missed day is not a verdict. You can join when you are ready." />
      <Hero src="/art/4-circles-header.png" kicker="TOGETHER" title="Circles" />
      <div className="flex items-center justify-between">
        <SectionTitle>{mine.length ? "Yours" : "Open"}</SectionTitle>
        {viewer ? <Link href="/circles/new" className="text-[15px] text-[#2C4A7A]">New</Link> : <Link href="/login" className="text-[15px] text-[#2C4A7A]">Sign in</Link>}
      </div>
      {groups.length === 0 ? (
        <div className="text-center">
          <img src="/art/7-empty-no-circle.png" alt="" className="mx-auto h-auto w-40" />
          <p className="mt-2 text-[15px] leading-snug text-[#6E6E73]">No circles yet. Be the first to open one. A few people and one shared situation is enough.</p>
          {viewer ? (
            <Link href="/circles/new" className="mt-3 inline-flex h-10 items-center rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">Open a circle</Link>
          ) : (
            <Link href="/signup" className="mt-3 inline-flex h-10 items-center rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">Create a quiet name</Link>
          )}
        </div>
      ) : (
        <HScroll>
          {groups.map((group, index) => {
            const member = viewer ? group.members.some((item) => item.userId === viewer.id) : false;
            return (
              <PictureCard key={group.id} href={`/circles/${group.id}`} src={artStrip[index % artStrip.length]} title={group.name} line={`${group.tag.label}${member ? " · here" : ""}`} />
            );
          })}
        </HScroll>
      )}
      {viewer && suggestions.length > 0 ? (
        <section className="grid gap-3">
          <SectionTitle>A fit</SectionTitle>
          {suggestions.map((group) => (
            <article key={group.id} className="rounded-[22px] bg-white p-4">
              <Link href={`/circles/${group.id}`} className="text-[17px] font-semibold">{group.name}</Link>
              <p className="mt-1 text-[15px] text-[#6E6E73]">{group.tag.label}</p>
              <form action={joinCircle} className="mt-3">
                <input type="hidden" name="groupId" value={group.id} />
                <Button type="submit" className="h-10 rounded-full bg-[#2C4A7A]">Join</Button>
              </form>
            </article>
          ))}
        </section>
      ) : null}
    </div>
  );
}
