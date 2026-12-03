import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { toggleSavedPassage } from "@/actions/features";

export default async function SavedPage() {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const saved = await prisma.savedPassage.findMany({
    where: { userId: viewer.id },
    include: { passage: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Saved</h1>
      <p className="mt-2 text-[15px] text-[#3F362C]">Passages you kept. They stay until you let them go.</p>
      <ul className="mt-4 grid gap-3">
        {saved.length === 0 ? <li className="text-[15px] text-[#3F362C]">None yet. Open a passage in the library and save it.</li> : null}
        {saved.map((item) => (
          <li key={item.id} className="rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4">
            <Link href={`/library/passage/${item.passageId}`} className="text-[15px] font-semibold text-[#7A4E12]">{item.passage.reference}</Link>
            <p className="library-quote mt-2 text-[16px] leading-[1.45]">{item.passage.text}</p>
            <form action={toggleSavedPassage} className="mt-2">
              <input type="hidden" name="passageId" value={item.passageId} />
              <button type="submit" className="text-[13px] text-[#7A4E12]">Remove</button>
            </form>
          </li>
        ))}
      </ul>
      <Link href="/library" className="mt-4 inline-block text-[15px] text-[#7A4E12]">Back to the library</Link>
    </div>
  );
}
