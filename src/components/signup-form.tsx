"use client";

import { useState } from "react";
import Link from "next/link";
import { places } from "@/config/places";
import { recoveryQuestions } from "@/config/recovery";
import { signup } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignupForm({ aliases }: { aliases: string[] }) {
  const [index, setIndex] = useState(0);
  const alias = aliases[index] ?? aliases[0] ?? "Gentle Path";
  return (
    <form action={signup} className="paper grid gap-4 rounded-3xl p-5">
      <div>
        <Label htmlFor="displayName">Your private name</Label>
        <Input id="displayName" name="displayName" required minLength={2} maxLength={40} className="mt-1 h-11" placeholder="Only you and caretakers see this" />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required className="mt-1 h-11" autoComplete="email" />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required minLength={8} className="mt-1 h-11" autoComplete="new-password" />
      </div>
      <div>
        <Label htmlFor="country">Country, if you want</Label>
        <select id="country" name="country" className="mt-1 h-11 w-full rounded-xl border border-input bg-card px-3 text-sm" defaultValue="">
          <option value="">Prefer not to say</option>
          {places.map((place) => (
            <option key={place.countryCode}>{place.country}</option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">Others see a region and a flag, never a city or a pin.</p>
      </div>
      <div className="rounded-2xl bg-secondary/80 p-3">
        <p className="text-sm">In the community you will be known as</p>
        <p className="font-heading text-2xl">{alias}</p>
        <input type="hidden" name="alias" value={alias} />
        <button type="button" className="mt-1 text-sm text-primary underline-offset-4 hover:underline" onClick={() => setIndex((value) => (value + 1) % aliases.length)}>
          Try another quiet name
        </button>
      </div>
      <div>
        <Label htmlFor="securityQuestion">A recovery question</Label>
        <select id="securityQuestion" name="securityQuestion" required className="mt-1 h-11 w-full rounded-xl border border-input bg-card px-3 text-sm" defaultValue="rest">
          {recoveryQuestions.map((item) => (
            <option key={item.id} value={item.id}>{item.prompt}</option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">There is no email service here. This answer, kept as a hash, is how you can set a new password. A caretaker can also make a one-time code.</p>
      </div>
      <div>
        <Label htmlFor="securityAnswer">Your answer</Label>
        <Input id="securityAnswer" name="securityAnswer" required minLength={4} maxLength={80} className="mt-1 h-11" autoComplete="off" />
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="shareRealName" value="1" className="mt-1" />
        <span>Let people see my private name. Leave this off to stay under the quiet name. Either way, no exact location is shown.</span>
      </label>
      <div className="flex items-start gap-2 text-sm">
        <input id="agree" type="checkbox" name="agree" value="1" required className="mt-1" />
        <label htmlFor="agree">
          I agree to the <Link href="/terms" className="text-[#2C4A7A]">Community Guidelines & Terms</Link> and the <Link href="/privacy" className="text-[#2C4A7A]">Privacy Policy</Link>. Easy Yoke has zero tolerance for objectionable content or abusive users.
        </label>
      </div>
      <Button type="submit" className="h-11 rounded-full">
        Join quietly
      </Button>
    </form>
  );
}
