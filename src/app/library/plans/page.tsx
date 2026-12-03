import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { readingPlans } from "@/config/plans";

export default async function PlansPage() {
  const viewer = await getCurrentUser();
  const progress = viewer
    ? await prisma.readingProgress.findMany({ where: { userId: viewer.id } })
    : [];
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.08em] text-[#7A4E12]">KING JAMES</p>
      <h1 className="font-display mt-1 text-[32px] leading-none font-bold tracking-[-0.04em]">Reading plans</h1>
      <p className="mt-2 text-[15px] text-[#3F362C]">Short plans. One passage a day if you want it. A missed day is just a missed day.</p>
      <ul className="mt-4 grid gap-3">
        {readingPlans.map((plan) => {
          const done = progress.filter((item) => item.planSlug === plan.slug).length;
          return (
            <li key={plan.slug}>
              <Link href={`/library/plans/${plan.slug}`} className="block rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4">
                <p className="text-[17px] font-semibold text-[#1C1C1E]">{plan.title}</p>
                <p className="mt-1 text-[14px] text-[#3F362C]">{plan.intention}</p>
                <p className="mt-2 text-[13px] text-[#7A4E12]">{done} of {plan.days.length} marked</p>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/library" className="mt-4 inline-block text-[15px] text-[#7A4E12]">Back to the library</Link>
    </div>
  );
}
