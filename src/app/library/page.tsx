import { prisma } from "@/lib/db";
import { LibraryBrowser } from "@/components/library-browser";

export default async function LibraryPage() {
  const passages = await prisma.passage.findMany({ include: { tags: true }, orderBy: { reference: "asc" } });
  return (
    <LibraryBrowser
      passages={passages.map((passage) => ({
        id: passage.id,
        reference: passage.reference,
        text: passage.text,
        tags: passage.tags.map((tag) => tag.tagSlug),
      }))}
    />
  );
}
