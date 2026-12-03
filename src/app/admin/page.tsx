import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { reviewReport } from "@/actions/admin";
import { ago } from "@/lib/format";
import { Button } from "@/components/ui/button";

export default async function AdminPage() {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  if (!viewer.isAdmin && !viewer.isModerator) redirect("/");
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
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Care</h1>
      <p className="mt-2 text-[15px] text-[#8E8E93]">
        {viewer.isAdmin ? "Caretaker queue. Private names stay on this page." : "Volunteer queue. You see quiet names, not private ones."}
      </p>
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
