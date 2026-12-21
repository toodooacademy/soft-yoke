import Link from "next/link";
import { prisma } from "@/lib/db";
import { login, loginDemo } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GentleAvatar } from "@/components/identity";
import { appConfig } from "@/config/app";
import { Hero, HScroll, PageKicker, SectionTitle } from "@/components/magazine";
import { PeopleDrift } from "@/components/people-drift";
import { BrandWordmark } from "@/components/brand-wordmark";
import { LegalLinks } from "@/components/legal-links";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; deleted?: string }> }) {
  const query = await searchParams;
  const demos = process.env.DEMO_LOGIN === "true"
    ? await prisma.user.findMany({
        where: { isSeed: true, email: { endsWith: `@${appConfig.emailDomain}` } },
        orderBy: { displayName: "asc" },
      })
    : [];
  const ordered = [...demos].sort((a, b) => {
    const rank = (email: string) => (email.startsWith("kevin") ? 0 : email.startsWith("amara") ? 1 : 2);
    return rank(a.email) - rank(b.email) || a.displayName.localeCompare(b.displayName);
  });
  return (
    <div className="grid gap-6">
      <PageKicker info={ordered.length > 0
        ? `Example people use the password demo1234. One tap signs you in as that quiet name. ${appConfig.tagline} Matthew 11:30, KJV.`
        : `${appConfig.tagline} Matthew 11:30, KJV. Create a quiet name, or enter if you already have one.`} />
      <Hero src="/art/8-signin-hero-no-text.png" kicker="MATTHEW 11:30" title="Sign in" verse={appConfig.tagline} />
      <BrandWordmark height={64} />
      <PeopleDrift />
      {ordered.length > 0 ? (
        <section className="grid gap-3">
          <SectionTitle>Example</SectionTitle>
          <HScroll>
            {ordered.map((person) => (
              <form key={person.id} action={loginDemo} className="w-[148px] shrink-0">
                <input type="hidden" name="email" value={person.email} />
                <button type="submit" className="w-full rounded-[18px] bg-white p-3 text-left">
                  <GentleAvatar seed={person.avatarSeed} name={person.alias} size={40} />
                  <span className="mt-2 block text-[15px] font-semibold">{person.alias}</span>
                  <span className="block text-[13px] text-[#6E6E73]">{person.region}</span>
                </button>
              </form>
            ))}
          </HScroll>
        </section>
      ) : null}
      <form action={login} className="paper grid gap-3 rounded-3xl p-5">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required className="mt-1 h-11" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required className="mt-1 h-11" />
        </div>
        {query.deleted ? <p className="text-sm text-[#6E6E73]">Your account has been deleted, and you are signed out.</p> : null}
        {query.error ? <p className="text-sm text-destructive">That email and password did not match. Try again when you are ready.</p> : null}
        <Button type="submit" className="h-11 rounded-full">Enter</Button>
        <p className="text-sm text-muted-foreground">
          <Link href="/forgot" className="text-primary">Forgot password</Link>
        </p>
        <p className="text-sm text-muted-foreground">
          New here? <Link href="/signup" className="text-primary">Create a quiet name</Link>
        </p>
      </form>
      <LegalLinks />
    </div>
  );
}
