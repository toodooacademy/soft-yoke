import Link from "next/link";
import { suggestAliases } from "@/lib/alias";
import { SignupForm } from "@/components/signup-form";
import { Hero, PageKicker } from "@/components/magazine";
import { LegalLinks } from "@/components/legal-links";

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
    recovery: "Please choose a recovery question and an answer that is not your password.",
    terms: "Please agree to the Community Guidelines and the Privacy Policy.",
  };
  return (
    <div className="grid gap-6">
      <PageKicker info="A quiet name is what others see. No city is stored. Caretakers can see the private name if a report needs care." />
      <Hero src="/art/8-signin-hero-no-text.png" kicker="WELCOME" title="Join" />
      {query.error ? <p className="mt-3 text-sm text-destructive">{message[query.error] ?? "Something needs another look."}</p> : null}
      <div className="mt-5">
        <SignupForm aliases={aliases.length ? aliases : ["Gentle Path"]} />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Already have a place here? <Link href="/login" className="text-primary">Enter</Link>
      </p>
      <LegalLinks />
    </div>
  );
}
