import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { LibraryBrowser } from "@/components/library-browser";
import { dailyVerseKey } from "@/lib/daily";

export default async function LibraryPage() {
  const viewer = await getCurrentUser();
  const passages = await prisma.passage.findMany({ include: { tags: true }, orderBy: { reference: "asc" } });
  const saved = viewer ? await prisma.savedPassage.findMany({ where: { userId: viewer.id }, select: { passageId: true } }) : [];
  const day = passages.find((passage) => passage.key === dailyVerseKey());
  return (
    <LibraryBrowser
      dayId={day?.id}
      savedIds={saved.map((item) => item.passageId)}
      passages={passages.map((passage) => ({
        id: passage.id,
        reference: passage.reference,
        text: passage.text,
        plain: passage.plainText,
        plainNote: passage.plainNote,
        tags: passage.tags.map((tag) => tag.tagSlug),
        whole: passage.key.startsWith("chapter:"),
        slug: passage.key.startsWith("chapter:") ? passage.key.slice("chapter:".length) : null,
      }))}
    />
  );
}
