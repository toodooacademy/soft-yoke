import { prisma } from "@/lib/db";
import { appConfig } from "@/config/app";
import { LibraryBrowser } from "@/components/library-browser";

export default async function LibraryPage() {
  const passages = await prisma.passage.findMany({ include: { tags: true }, orderBy: { reference: "asc" } });
  return (
    <div>
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Library</h1>
      <p className="mt-2 text-[13px] text-[#8E8E93]">{appConfig.translationNote}</p>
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
