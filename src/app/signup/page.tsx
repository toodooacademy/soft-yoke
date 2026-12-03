import Link from "next/link";
import { suggestAliases } from "@/lib/alias";
import { SignupForm } from "@/components/signup-form";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  const aliases = await suggestAliases(8);
  const message: Record<string, string> = {
    email: "Please use a real email shape.",
    password: "Please choose a password of at least 8 characters.",
    name: "Please add the private name you want caretakers to know.",
    alias: "Please keep a quiet name.",
    taken: "That email is already here. You can enter instead.",
    "alias-taken": "That quiet name was just taken. Try another.",
  };
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Join</h1>
      <p className="mt-2 text-[15px] text-[#8E8E93]">A quiet name. No city.</p>
      {query.error ? <p className="mt-3 text-sm text-destructive">{message[query.error] ?? "Something needs another look."}</p> : null}
      <div className="mt-5">
        <SignupForm aliases={aliases.length ? aliases : ["Quiet Harbor"]} />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Already have a place here? <Link href="/login" className="text-primary">Enter</Link>
      </p>
    </div>
  );
}
