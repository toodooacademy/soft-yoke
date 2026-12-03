import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { addJournalEntry, shareJournalLine } from "@/actions/features";
import { ago } from "@/lib/format";
import { Hero, PageKicker } from "@/components/magazine";

export default async function JournalPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const query = await searchParams;
  const entries = await prisma.journalEntry.findMany({
    where: { userId: viewer.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageKicker info="Private. Only you can read what you write here. Sharing sends just the first line to the feed, under your quiet name." />
      <Hero src="/art/5-library-header.png" kicker="PRIVATE" title="Journal" />
      {query.error === "blocked" ? <p className="mt-3 text-[15px] text-[#6C6C70]">That wording wasn’t kept. Unkind words aren’t part of this room.</p> : null}
      {query.error === "short" ? <p className="mt-3 text-[15px] text-[#6C6C70]">A few words are enough, when you are ready.</p> : null}
      <form action={addJournalEntry} className="ios-card mt-4 grid gap-3 p-4">
        <label className="text-[15px]">
          Kind
          <select name="kind" className="mt-1 h-11 w-full rounded-[12px] bg-[#F2F2F7] px-3">
            <option value="prayer">Prayer</option>
            <option value="note">Note</option>
          </select>
        </label>
        <label className="text-[15px]">
          Words
          <textarea name="body" required maxLength={2000} className="mt-1 min-h-28 w-full rounded-[12px] bg-[#F2F2F7] p-3" placeholder="Only you will see this." />
        </label>
        <button type="submit" className="h-11 w-fit rounded-full bg-[#007AFF] px-4 text-white">Keep it private</button>
      </form>
      <ul className="mt-4 grid gap-3">
        {entries.length === 0 ? <li className="text-[15px] text-[#8E8E93]">Nothing written yet.</li> : null}
        {entries.map((entry) => {
          const line = entry.body.split("\n").map((part) => part.trim()).find(Boolean);
          return (
            <li key={entry.id} className="ios-card p-4">
              <p className="text-[12px] font-semibold tracking-[0.04em] text-[#8E8E93]">{entry.kind === "prayer" ? "PRAYER" : "NOTE"} · {ago(entry.createdAt)}</p>
              <p className="mt-2 whitespace-pre-wrap text-[15px] leading-[1.35]">{entry.body}</p>
              {entry.sharedPostId ? (
                <Link href={`/post/${entry.sharedPostId}`} className="mt-2 inline-block text-[13px] text-[#007AFF]">One line is on the feed, under your quiet name.</Link>
              ) : line ? (
                <form action={shareJournalLine} className="mt-3">
                  <input type="hidden" name="entryId" value={entry.id} />
                  <button type="submit" className="text-[15px] text-[#007AFF]">Share one line anonymously</button>
                  <p className="text-[12px] text-[#8E8E93]">Only the first line goes to the feed. The rest stays here.</p>
                </form>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
