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
      <h1 className="font-heading text-4xl">Join from anywhere</h1>
      <p className="mt-2 text-muted-foreground">
        You will receive a gentle public name and an abstract portrait. Your email and private name stay off the feed, the circles, and the listening rooms.
      </p>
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
