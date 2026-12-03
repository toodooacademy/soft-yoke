import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { dailyVerseKey } from "@/lib/daily";
import { updateReminders } from "@/actions/features";
import { ReminderPreview } from "@/components/reminder-preview";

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
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Reminders</h1>
      <p className="mt-2 text-[15px] text-[#6C6C70]">A quiet nudge, if you want one. Nothing is lost if you miss it. There is no streak to protect.</p>
      {query.saved ? <p className="mt-3 text-[15px] text-[#34C759]">Saved. You can change this whenever you like.</p> : null}
      <ReminderPreview
        reference={passage?.reference ?? "Psalm 23:1"}
        text={passage?.text ?? "The LORD is my shepherd; I shall not want."}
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
      <p className="mt-3 text-[13px] text-[#8E8E93]">
        This preview is what a home-screen widget would show. The phone widget itself needs the future app. While this page is open near your hour, a gentle note can appear. It will not chase you.
      </p>
      <Link href="/profile/me" className="mt-3 inline-block text-[15px] text-[#007AFF]">Back to You</Link>
    </div>
  );
}
