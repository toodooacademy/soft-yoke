import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { coarsenGeohash } from "@/lib/geohash";
import { ComposeForm } from "@/components/compose-form";
import { Hero, PageKicker } from "@/components/magazine";

export default async function ComposePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const area = await prisma.user.findUnique({
    where: { id: viewer.id },
    select: { locationEnabled: true, areaCell: true },
  });
  const canShareNearby = Boolean(area?.locationEnabled && coarsenGeohash(area.areaCell ?? ""));
  const query = await searchParams;
  return (
    <div className="grid gap-6">
      <PageKicker info={`You are writing as ${viewer.alias}. A quiet name hides your private name and email. People see a region, never a city. Unkind wording is not posted.`} />
      <Hero src="/art/1-feed-header.png" kicker={viewer.alias.toUpperCase()} title="A note" />
      {query.error === "blocked" ? <p className="mt-3 text-[15px] text-[#6C6C70]">That note wasn’t posted. Unkind words aren’t part of this room.</p> : null}
      {query.error === "intent" ? <p className="mt-3 text-[15px] text-[#6C6C70]">Choose what this note is for.</p> : null}
      {query.error && query.error !== "blocked" && query.error !== "intent" ? <p className="mt-3 text-sm text-destructive">Please keep the short note within a few sentences.</p> : null}
      <div className="mt-5">
        <ComposeForm alias={viewer.alias} canShareNearby={canShareNearby} />
      </div>
    </div>
  );
}
