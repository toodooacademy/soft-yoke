import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { ago } from "@/lib/format";

export default async function ThanksPage() {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const notes = await prisma.appreciation.findMany({
    where: { toUserId: viewer.id },
    include: { fromUser: { select: identitySelect }, reply: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Quiet thanks</h1>
      <p className="mt-2 text-[15px] text-[#6C6C70]">Only you can see these. They are not shown on the feed, and they are not a score.</p>
      <ul className="mt-4 grid gap-3">
        {notes.length === 0 ? <li className="text-[15px] text-[#8E8E93]">None yet. When a reply of yours helps someone, it will arrive here.</li> : null}
        {notes.map((note) => {
          const who = presentUser(note.fromUser, { forceAlias: true, viewerRegion: viewer.region });
          return (
            <li key={note.id} className="ios-card p-4">
              <p className="text-[15px] font-semibold">{who.name}</p>
              <p className="mt-1 text-[13px] text-[#8E8E93]">{ago(note.createdAt)}</p>
              <p className="mt-2 text-[15px]">{note.note || "They said your reply helped."}</p>
              <p className="mt-2 text-[13px] text-[#6C6C70]">About: {note.reply.body.slice(0, 140)}</p>
              <Link href={`/post/${note.reply.postId}#reply-${note.replyId}`} className="mt-2 inline-block text-[13px] text-[#007AFF]">Open the note</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
