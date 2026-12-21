import { prisma } from "@/lib/db";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim().slice(0, 80) ?? "";
  const passages = await prisma.passage.findMany({
    where: q
      ? {
          OR: [
            { reference: { contains: q, mode: "insensitive" } },
            { plainText: { contains: q, mode: "insensitive" } },
            { book: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { reference: "asc" },
    take: 40,
    select: { id: true, reference: true, text: true, plainText: true, book: true },
  });
  return json({
    passages: passages.map((passage) => ({
      id: passage.id,
      reference: passage.reference,
      book: passage.book,
      text: passage.text,
      plain: passage.plainText,
    })),
  });
}
