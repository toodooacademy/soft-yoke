import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ComposeForm } from "@/components/compose-form";

export default async function ComposePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const query = await searchParams;
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-heading text-4xl">What are you carrying?</h1>
      <p className="mt-2 text-muted-foreground">
        A short note is enough. A longer part is optional. You can share it under {viewer.alias}.
      </p>
      {query.error ? <p className="mt-3 text-sm text-destructive">Please keep the short note within a few sentences.</p> : null}
      <div className="mt-5">
        <ComposeForm alias={viewer.alias} />
      </div>
    </div>
  );
}
