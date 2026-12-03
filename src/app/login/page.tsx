import Link from "next/link";
import { prisma } from "@/lib/db";
import { login, loginDemo } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GentleAvatar } from "@/components/identity";
import { appConfig } from "@/config/app";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  const demos = process.env.DEMO_LOGIN === "true"
    ? await prisma.user.findMany({
        where: { email: { endsWith: `@${appConfig.emailDomain}` } },
        orderBy: { displayName: "asc" },
      })
    : [];
  const ordered = [...demos].sort((a, b) => {
    const rank = (email: string) => (email.startsWith("kevin") ? 0 : email.startsWith("amara") ? 1 : 2);
    return rank(a.email) - rank(b.email) || a.displayName.localeCompare(b.displayName);
  });
  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <div className="relative overflow-hidden rounded-[18px]">
        <img src="/art/8-signin-hero-no-text.png" alt="" width={1024} height={1280} className="block h-auto w-full" loading="lazy" />
        <div className="absolute inset-x-0 bottom-0 flex h-[30%] flex-col items-center justify-center px-6 text-center">
          <p className="text-[17px] leading-snug text-[#1C1C1E]">{appConfig.tagline}</p>
          <p className="mt-1 text-[13px] text-[#6C6C70]">Matthew 11:30 · KJV</p>
        </div>
      </div>
      <div>
        <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Sign in</h1>
        <p className="mt-3 text-[15px] text-[#8E8E93]">Demo password demo1234.</p>
      </div>
      {ordered.length > 0 ? (
        <section>
          <h2 className="font-heading text-2xl">Demo people</h2>
          <p className="mt-1 text-sm text-muted-foreground">Every demo password is demo1234. One tap is enough.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {ordered.map((person) => (
              <form key={person.id} action={loginDemo}>
                <input type="hidden" name="email" value={person.email} />
                <button type="submit" className="paper flex w-full items-center gap-3 rounded-3xl p-3 text-left hover:border-primary">
                  <GentleAvatar seed={person.avatarSeed} />
                  <span>
                    <span className="block font-medium">{person.displayName}</span>
                    <span className="block text-sm text-muted-foreground">appears as {person.alias} · {person.region}</span>
                    {person.isAdmin ? <span className="text-xs text-primary">Caretaker</span> : null}
                  </span>
                </button>
              </form>
            ))}
          </div>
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
        {query.error ? <p className="text-sm text-destructive">That email and password did not match. Try again when you are ready.</p> : null}
        <Button type="submit" className="h-11 rounded-full">Enter</Button>
        <p className="text-sm text-muted-foreground">
          New here? <Link href="/signup" className="text-primary">Create a quiet name</Link>
        </p>
      </form>
    </div>
  );
}
