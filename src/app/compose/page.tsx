import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ComposeForm } from "@/components/compose-form";

export default async function ComposePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const query = await searchParams;
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">New note</h1>
      <p className="mt-2 text-[15px] text-[#8E8E93]">As {viewer.alias}</p>
      {query.error === "blocked" ? <p className="mt-3 text-[15px] text-[#6C6C70]">That note wasn’t posted. Unkind words aren’t part of this room.</p> : null}
      {query.error && query.error !== "blocked" ? <p className="mt-3 text-sm text-destructive">Please keep the short note within a few sentences.</p> : null}
      <div className="mt-5">
        <ComposeForm alias={viewer.alias} />
      </div>
    </div>
  );
}
