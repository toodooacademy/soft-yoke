import Link from "next/link";
import { prisma } from "@/lib/db";
import { dailyVerseKey } from "@/lib/daily";
import { AudioReader } from "@/components/audio-reader";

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
    <div>
      <Link href="/sessions" className="text-[15px] text-[#007AFF]">‹ Listen</Link>
      <h1 className="font-display mt-2 text-[32px] leading-none font-bold tracking-[-0.04em]">Read aloud</h1>
      <p className="mt-2 text-[15px] text-[#6C6C70]">A free browser voice, soft music, and a sleep timer. Nothing is recorded.</p>
      <div className="ios-card mt-4 p-4">
        <AudioReader reference={fallback.reference} text={fallback.text} verses={verses} />
      </div>
    </div>
  );
}
