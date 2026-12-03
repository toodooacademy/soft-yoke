import Link from "next/link";
import { prisma } from "@/lib/db";
import { dailyVerseKey } from "@/lib/daily";
import { AudioReader } from "@/components/audio-reader";
import { Hero, PageKicker } from "@/components/magazine";

export default async function ReadPage({ searchParams }: { searchParams: Promise<{ passage?: string }> }) {
  const query = await searchParams;
  const requested = query.passage;
  const passage = requested
    ? await prisma.passage.findUnique({ where: { id: requested } })
    : await prisma.passage.findUnique({ where: { key: dailyVerseKey() } });
  const fallback = passage ?? (await prisma.passage.findFirst({ orderBy: { reference: "asc" } }));
  if (!fallback) {
    return <p className="text-[15px] text-[#8E8E93]">The library is empty.</p>;
  }
  const verses = JSON.parse(fallback.versesJson) as { verse: number; text: string }[];
  return (
    <div className="grid gap-6">
      <PageKicker info="A free browser voice, soft music, and a sleep timer. Nothing is recorded." />
      <Hero src="/art/3-listening-morning.png" kicker="ALONE" title="Read aloud" verse={fallback.text.split(/(?<=\.)\s/)[0]} />
      <div className="rounded-[22px] bg-white p-4">
        <AudioReader reference={fallback.reference} text={fallback.text} plain={fallback.plainText} plainNote={fallback.plainNote} verses={verses} />
      </div>
    </div>
  );
}
