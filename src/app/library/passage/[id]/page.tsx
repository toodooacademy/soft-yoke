import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { toggleSavedPassage } from "@/actions/features";
import { VerseCard } from "@/components/verse-card";
import { tagBySlug } from "@/config/tags";
import { Hero, PageKicker } from "@/components/magazine";
import { appConfig } from "@/config/app";

export default async function PassagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await getCurrentUser();
  const passage = await prisma.passage.findUnique({ where: { id }, include: { tags: true } });
  if (!passage) notFound();
  const saved = viewer
    ? await prisma.savedPassage.findUnique({ where: { userId_passageId: { userId: viewer.id, passageId: id } } })
    : null;
  return (
    <div>
      <PageKicker info={`King James, public domain. Save it, or make a card image in the ${appConfig.name} palette.`} />
      <Hero src="/art/5-library-header.png" kicker={passage.reference.toUpperCase()} verse={passage.text} />
      <p className="mt-3 text-[13px] text-[#3F362C]">{passage.tags.map((tag) => tagBySlug(tag.tagSlug)?.label ?? tag.tagSlug).join(" · ")}</p>
      {viewer ? (
        <form action={toggleSavedPassage} className="mt-4">
          <input type="hidden" name="passageId" value={passage.id} />
          <button type="submit" className="h-10 rounded-full bg-[#7A4E12] px-4 text-[15px] text-white">
            {saved ? "Saved" : "Save passage"}
          </button>
        </form>
      ) : (
        <Link href="/login" className="mt-4 inline-block text-[15px] text-[#7A4E12]">Sign in to save</Link>
      )}
      <VerseCard reference={passage.reference} text={passage.text} />
    </div>
  );
}
