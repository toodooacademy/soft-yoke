import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { tags } from "@/config/tags";
import { createCircle } from "@/actions/circles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Hero, PageKicker } from "@/components/magazine";

export default async function NewCirclePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  const query = await searchParams;
  return (
    <div className="grid gap-6">
      <PageKicker info="A circle holds about 5 to 12 people under quiet names. Pick one situation and a daily or weekly rhythm." />
      <Hero src="/art/4-circles-header.png" kicker="TOGETHER" title="New circle" />
      <form action={createCircle} className="paper mt-5 grid gap-4 rounded-3xl p-5">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required minLength={3} maxLength={60} className="mt-1 h-11" placeholder="Morning light" />
        </div>
        <div>
          <Label htmlFor="intention">Intention</Label>
          <Textarea id="intention" name="intention" required minLength={8} maxLength={280} className="mt-1 min-h-24" placeholder="A place to tell the truth about the day, without shame." />
        </div>
        <div>
          <Label htmlFor="tagSlug">Shared situation</Label>
          <select id="tagSlug" name="tagSlug" className="mt-1 h-11 w-full rounded-xl border border-input bg-card px-3 text-sm">
            {tags.map((tag) => (
              <option key={tag.slug} value={tag.slug}>{tag.label}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="cadence">Check-in rhythm</Label>
          <select id="cadence" name="cadence" className="mt-1 h-11 w-full rounded-xl border border-input bg-card px-3 text-sm">
            <option value="daily">Daily, on a shared calendar</option>
            <option value="weekly">Weekly</option>
          </select>
          <p className="mt-1 text-xs text-muted-foreground">The circle shares one calendar, so morning in one country and evening in another can count as the same day.</p>
        </div>
        {query.error ? <p className="text-sm text-destructive">Please add a name, an intention, and a situation.</p> : null}
        <Button type="submit" className="h-11 rounded-full">Open the circle</Button>
      </form>
    </div>
  );
}
