import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { markNotificationsRead } from "@/actions/social";
import { ago } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Hero, PageKicker } from "@/components/magazine";

export default async function NotificationsPage() {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const notes = await prisma.notification.findMany({
    where: { userId: viewer.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <div>
      <PageKicker info="Notes about replies, prayers, and invitations. They stay until you mark them read." />
      <Hero src="/art/1-feed-header.png" kicker="YOU" title="Notes" />
      {notes.some((note) => !note.read) ? (
        <form action={markNotificationsRead}>
          <Button type="submit" variant="secondary" className="h-10 rounded-full">Mark read</Button>
        </form>
      ) : null}
      <ul className="mt-5 grid gap-3">
        {notes.length === 0 ? <li className="text-muted-foreground">Nothing waiting. You can rest.</li> : null}
        {notes.map((note) => (
          <li key={note.id} className={`paper rounded-3xl p-4 ${note.read ? "opacity-75" : ""}`}>
            <p className="font-medium">{note.title}</p>
            <p className="mt-1 text-sm leading-relaxed">{note.body}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              {ago(note.createdAt)}
              {note.href ? (
                <>
                  {" · "}
                  <Link href={note.href} className="text-primary">Open</Link>
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
