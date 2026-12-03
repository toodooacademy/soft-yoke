import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { planBySlug } from "@/config/plans";
import { completePlanDay } from "@/actions/features";
import { Hero, PageKicker } from "@/components/magazine";
import { PlainWords } from "@/components/plain-words";

export default async function PlanPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = planBySlug(slug);
  if (!plan) notFound();
  const viewer = await getCurrentUser();
  const passages = await prisma.passage.findMany({ where: { key: { in: plan.days.map((day) => day.passageKey) } } });
  const byKey = new Map(passages.map((passage) => [passage.key, passage]));
  const done = new Set(
    viewer
      ? (await prisma.readingProgress.findMany({ where: { userId: viewer.id, planSlug: slug } })).map((item) => item.dayNumber)
      : [],
  );
  return (
    <div className="grid gap-6">
      <PageKicker info={plan.intention} />
      <Hero src="/art/5-library-header.png" kicker="PLAN" title={plan.title} />
      <Link href="/library/plans" className="text-[15px] text-[#7A4E12]">All plans</Link>
      <ol className="mt-4 grid gap-3">
        {plan.days.map((day, index) => {
          const passage = byKey.get(day.passageKey);
          const number = index + 1;
          const marked = done.has(number);
          return (
            <li key={day.passageKey} className="rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4">
              <p className="text-[12px] font-semibold text-[#7A4E12]">DAY {number}</p>
              <p className="mt-1 text-[15px] font-semibold">{passage?.reference ?? day.reference}</p>
              <p className="library-quote mt-2 text-[17px] leading-[1.45]">{passage?.text ?? "This passage will appear when the library has it."}</p>
              {passage?.plainText ? <PlainWords plain={passage.plainText} note={passage.plainNote} reference={passage.reference} /> : null}
              {viewer ? (
                <form action={completePlanDay} className="mt-3">
                  <input type="hidden" name="plan" value={plan.slug} />
                  <input type="hidden" name="day" value={number} />
                  <button type="submit" className="text-[15px] text-[#7A4E12]">{marked ? "Marked. Tap to undo." : "Mark this day"}</button>
                </form>
              ) : (
                <Link href="/login" className="mt-3 inline-block text-[15px] text-[#7A4E12]">Sign in to keep a place</Link>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
