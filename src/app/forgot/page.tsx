import Link from "next/link";
import { prisma } from "@/lib/db";
import { questionPrompt } from "@/config/recovery";
import { resetWithCode, resetWithQuestion } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Hero, PageKicker } from "@/components/magazine";

export default async function ForgotPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; error?: string }>;
}) {
  const query = await searchParams;
  const email = (query.email ?? "").trim().toLowerCase();
  const user = email ? await prisma.user.findUnique({ where: { email }, select: { securityQuestion: true, resetLockedUntil: true } }) : null;
  const prompt = questionPrompt(user?.securityQuestion);
  const locked = Boolean(user?.resetLockedUntil && user.resetLockedUntil.getTime() > Date.now());
  const message: Record<string, string> = {
    match: "That did not match. You can try again, or ask a caretaker for a one-time code.",
    password: "Please choose a password of at least 8 characters.",
    wait: "Please wait a little while, then try again. A caretaker can still help.",
  };
  return (
    <div className="grid gap-6">
      <PageKicker info="There is no email service. You can answer the recovery question you chose, or use a one-time code a caretaker gives you in person. The code works once and then expires." />
      <Hero src="/art/8-signin-hero-no-text.png" kicker="QUIETLY" title="Reset" compact />
      {query.error ? <p className="text-sm text-destructive">{message[query.error] ?? "Something needs another look."}</p> : null}
      {!email ? (
        <form className="paper grid gap-3 rounded-3xl p-5" action="/forgot" method="get">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required className="mt-1 h-11" />
          </div>
          <Button type="submit" className="h-11 rounded-full">Continue</Button>
          <p className="text-sm text-muted-foreground">If a recovery question was saved, it appears next. If not, a caretaker at the Care desk can make a code.</p>
        </form>
      ) : (
        <div className="grid gap-4">
          <p className="text-[15px] text-[#3F362C]">For {email}</p>
          {locked ? <p className="text-[15px]">Please wait a little while. Too many tries are resting.</p> : null}
          {prompt && !locked ? (
            <form action={resetWithQuestion} className="paper grid gap-3 rounded-3xl p-5">
              <input type="hidden" name="email" value={email} />
              <p className="text-[15px] font-semibold">{prompt}</p>
              <div>
                <Label htmlFor="answer">Answer</Label>
                <Input id="answer" name="answer" required minLength={4} className="mt-1 h-11" autoComplete="off" />
              </div>
              <div>
                <Label htmlFor="password">New password</Label>
                <Input id="password" name="password" type="password" required minLength={8} className="mt-1 h-11" autoComplete="new-password" />
              </div>
              <Button type="submit" className="h-11 rounded-full">Set a new password</Button>
            </form>
          ) : (
            <p className="text-[15px] leading-snug">No recovery question is stored for this email. A caretaker can make a one-time code from the Care desk and give it to you in person.</p>
          )}
          <form action={resetWithCode} className="paper grid gap-3 rounded-3xl p-5">
            <p className="text-[15px] font-semibold">I have a caretaker code</p>
            <input type="hidden" name="email" value={email} />
            <div>
              <Label htmlFor="code">One-time code</Label>
              <Input id="code" name="code" required minLength={6} className="mt-1 h-11" autoComplete="off" />
            </div>
            <div>
              <Label htmlFor="code-password">New password</Label>
              <Input id="code-password" name="password" type="password" required minLength={8} className="mt-1 h-11" autoComplete="new-password" />
            </div>
            <Button type="submit" className="h-11 rounded-full" variant="secondary">Use the code</Button>
          </form>
        </div>
      )}
      <Link href="/login" className="text-[15px] text-[#2C4A7A]">Back to sign in</Link>
    </div>
  );
}
