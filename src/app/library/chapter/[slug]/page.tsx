import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Hero, PageKicker } from "@/components/magazine";

type Verse = { verse: number; text: string; plain?: string };

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const passage = await prisma.passage.findUnique({ where: { key: `chapter:${slug}` } });
  if (!passage) notFound();
  const verses = JSON.parse(passage.versesJson) as Verse[];
  return (
    <div className="grid gap-4">
      <PageKicker info="King James, public domain, read straight through. In plain words is a simple explanation under each verse, not scripture." />
      <Hero src="/art/5-library-header.png" kicker="WHOLE CHAPTER" title={passage.reference} compact />
      <p className="text-[15px] leading-snug text-[#3F362C]">{passage.plainNote}</p>
      <p className="text-[11px] leading-snug text-[#8A7358]">In plain words, a simple explanation, not scripture. The King James text stays above each line.</p>
      <ol className="grid gap-3">
        {verses.map((verse) => (
          <li key={verse.verse} className="rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4">
            <p className="text-[12px] font-semibold text-[#7A4E12]">{passage.reference}:{verse.verse} · KJV</p>
            <p className="library-quote mt-2 text-[17px] leading-[1.5]">{verse.text}</p>
            {verse.plain ? <p className="mt-2 text-[15px] leading-snug text-[#1C1C1E]">{verse.plain}</p> : null}
          </li>
        ))}
      </ol>
      <Link href="/library" className="text-[15px] text-[#7A4E12]">Back to the library</Link>
    </div>
  );
}
