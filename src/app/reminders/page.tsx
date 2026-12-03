import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { dailyVerseKey } from "@/lib/daily";
import { updateReminders } from "@/actions/features";
import { ReminderPreview } from "@/components/reminder-preview";
import { QuietToast } from "@/components/quiet-toast";
import { Hero, PageKicker } from "@/components/magazine";

export default async function RemindersPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const query = await searchParams;
  const passage = await prisma.passage.findUnique({ where: { key: dailyVerseKey() } });
  const membership = await prisma.groupMember.findFirst({
    where: { userId: viewer.id },
    include: { group: true },
  });
  return (
    <div>
      <PageKicker info="A quiet nudge, if you want one. Nothing is lost if you miss it. There is no streak to protect. This preview is what a home-screen widget would show. The phone widget itself needs the future app." />
      <Hero src="/art/3-listening-morning.png" kicker="YOU" title="Reminders" verse={passage?.text.split(/(?<=\.)\s/)[0]} />
      <QuietToast message={query.saved ? "Saved" : null} />
      <ReminderPreview
        reference={passage?.reference ?? "Psalm 23:1"}
        text={passage?.text ?? "The LORD is my shepherd; I shall not want."}
        plain={passage?.plainText}
        plainNote={passage?.plainNote}
        circle={membership?.group.name ?? null}
      />
      <form action={updateReminders} className="ios-card mt-4 grid gap-3 p-4">
        <label className="flex items-start gap-2 text-[15px]">
          <input type="checkbox" name="verse" value="1" defaultChecked={viewer.remindVerse} className="mt-1" />
          Today’s verse, once, around the hour you choose.
        </label>
        <label className="flex items-start gap-2 text-[15px]">
          <input type="checkbox" name="circle" value="1" defaultChecked={viewer.remindCircle} className="mt-1" />
          A circle check-in, only if one is open. Missing it is fine.
        </label>
        <label className="text-[15px]">
          Hour
          <input name="hour" type="number" min={6} max={21} defaultValue={viewer.remindHour} className="mt-1 h-11 w-24 rounded-[12px] bg-[#F2F2F7] px-3" />
        </label>
        <button type="submit" className="h-11 w-fit rounded-full bg-[#007AFF] px-4 text-white">Save</button>
      </form>
      <Link href="/profile/me" className="text-[15px] text-[#007AFF]">Back to You</Link>
    </div>
  );
}
