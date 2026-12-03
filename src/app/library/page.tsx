import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { LibraryBrowser } from "@/components/library-browser";

export default async function LibraryPage() {
  const viewer = await getCurrentUser();
  const passages = await prisma.passage.findMany({ include: { tags: true }, orderBy: { reference: "asc" } });
  const saved = viewer ? await prisma.savedPassage.findMany({ where: { userId: viewer.id }, select: { passageId: true } }) : [];
  return (
    <LibraryBrowser
      savedIds={saved.map((item) => item.passageId)}
      passages={passages.map((passage) => ({
        id: passage.id,
        reference: passage.reference,
        text: passage.text,
        plain: passage.plainText,
        plainNote: passage.plainNote,
        tags: passage.tags.map((tag) => tag.tagSlug),
      }))}
    />
  );
}
