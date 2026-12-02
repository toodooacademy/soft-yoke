import { prisma } from "@/lib/db";
import { appConfig } from "@/config/app";
import { LibraryBrowser } from "@/components/library-browser";

export default async function LibraryPage() {
  const passages = await prisma.passage.findMany({ include: { tags: true }, orderBy: { reference: "asc" } });
  return (
    <div>
      <h1 className="font-heading text-4xl">Passage library</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        {appConfig.translationNote} These words are here to be borrowed gently. They are sorted by the situations people bring.
      </p>
      <div className="mt-6">
        <LibraryBrowser
          passages={passages.map((passage) => ({
            id: passage.id,
            reference: passage.reference,
            text: passage.text,
            tags: passage.tags.map((tag) => tag.tagSlug),
          }))}
        />
      </div>
    </div>
  );
}
