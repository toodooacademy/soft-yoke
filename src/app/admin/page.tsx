import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { reviewReport } from "@/actions/admin";
import { issueResetCode } from "@/actions/auth";
import { cookies } from "next/headers";
import { ago } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Hero, PageKicker } from "@/components/magazine";

export default async function AdminPage() {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  if (!viewer.isAdmin && !viewer.isModerator) redirect("/");
  const jar = await cookies();
  const revealRaw = jar.get("ct_reset_reveal")?.value;
  if (revealRaw) jar.delete("ct_reset_reveal");
  let reveal: { alias?: string; code?: string } | null = null;
  if (revealRaw && viewer.isAdmin) {
    try {
      reveal = JSON.parse(revealRaw) as { alias?: string; code?: string };
    } catch {
      reveal = null;
    }
  }
  const reports = await prisma.report.findMany({
    orderBy: { createdAt: "desc" },
    include: { reporter: true },
  });
  const rows = await Promise.all(
    reports.map(async (report) => {
      if (report.targetType === "post") {
        const post = await prisma.post.findUnique({ where: { id: report.targetId }, include: { author: true } });
        return { report, title: post?.summary ?? "Missing note", author: post?.author, hidden: post?.hidden ?? false };
      }
      const reply = await prisma.reply.findUnique({ where: { id: report.targetId }, include: { author: true, post: true } });
      return { report, title: reply?.body ?? "Missing reply", author: reply?.author, hidden: reply?.hidden ?? false, href: reply ? `/post/${reply.postId}` : null };
    }),
  );
  return (
    <div>
      <PageKicker info={viewer.isAdmin ? "Caretaker queue. Private names stay on this page." : "Volunteer queue. You see quiet names, not private ones."} />
      <Hero src="/art/4-circles-header.png" kicker="CARE" title="Reports" compact />
      {viewer.isAdmin ? (
        <section className="paper mt-4 rounded-3xl p-4">
          <h2 className="text-[17px] font-semibold">Password help</h2>
          <p className="mt-1 text-[14px] leading-snug text-[#3F362C]">
            Make a one-time code for someone who cannot use their recovery question. Give it to them in person. It works once, for 30 minutes, and is not stored in a way you can read later.
          </p>
          <form action={issueResetCode} className="mt-3 flex flex-wrap gap-2">
            <input name="email" type="email" required placeholder="Their email" className="h-11 min-w-0 flex-1 rounded-[12px] bg-[#F2F2F7] px-3 text-[15px]" />
            <Button type="submit" className="h-11 rounded-full">Make a code</Button>
          </form>
          {reveal?.code ? (
            <p className="mt-3 text-[15px]">For {reveal.alias}: <span className="font-semibold tracking-wide">{reveal.code}</span></p>
          ) : null}
        </section>
      ) : null}
      <ul className="mt-5 grid gap-3">
        {rows.length === 0 ? <li className="text-muted-foreground">No reports. The room is calm.</li> : null}
        {rows.map(({ report, title, author, hidden }) => (
          <li key={report.id} className="paper rounded-3xl p-4">
            <p className="text-sm text-muted-foreground">{report.status} · {ago(report.createdAt)} · {report.reason}</p>
            <p className="mt-2">{title}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Writer: {viewer.isAdmin ? `${author?.displayName ?? "unknown"} · ` : ""}quiet name {author?.alias} · {author?.region ?? "region unknown"}
              <br />
              Reported by {viewer.isAdmin ? `${report.reporter.displayName} (` : ""}{report.reporter.alias}{viewer.isAdmin ? ")" : ""}
              {report.note ? ` · ${report.note}` : ""}
              {hidden ? " · already hidden" : ""}
            </p>
            {report.status === "open" ? (
              <div className="mt-3 flex gap-2">
                <form action={reviewReport}>
                  <input type="hidden" name="reportId" value={report.id} />
                  <input type="hidden" name="action" value="reviewed" />
                  <Button type="submit" variant="secondary" className="h-10 rounded-full">Mark reviewed</Button>
                </form>
                <form action={reviewReport}>
                  <input type="hidden" name="reportId" value={report.id} />
                  <input type="hidden" name="action" value="hide" />
                  <Button type="submit" variant="outline" className="h-10 rounded-full">Hide the note</Button>
                </form>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
