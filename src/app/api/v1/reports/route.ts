import { reportReasons } from "@/config/tags";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { json, options, readJson, text } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const body = await readJson(request);
  const targetType = text(body.targetType, 20);
  const targetId = text(body.targetId, 40);
  const reason = text(body.reason, 80);
  const note = text(body.note, 500);
  if ((targetType !== "post" && targetType !== "reply") || !targetId) {
    return json({ error: "Choose a note or a reply." }, 400);
  }
  if (!reportReasons.includes(reason as (typeof reportReasons)[number])) {
    return json({ error: "Choose a reason a caretaker can understand." }, 400);
  }
  await prisma.report.create({
    data: { reporterId: user.id, targetType, targetId, reason, note: note || null },
  });
  const caretakers = await prisma.user.findMany({ where: { isAdmin: true }, select: { id: true } });
  await Promise.all(
    caretakers.map((caretaker) =>
      prisma.notification.create({
        data: {
          userId: caretaker.id,
          kind: "report",
          title: "A note was set aside for a caretaker",
          body: reason,
          href: "/admin",
        },
      }),
    ),
  );
  return json({ ok: true });
}
