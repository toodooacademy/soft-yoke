"use client";

import { useMemo, useState } from "react";
import { tags } from "@/config/tags";
import { noteIntents, type NoteIntent } from "@/config/intents";
import { appConfig } from "@/config/app";
import { needsCare } from "@/lib/crisis";
import { createPost } from "@/actions/posts";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CrisisNote } from "@/components/crisis-note";

export function ComposeForm({ alias, canShareNearby }: { alias: string; canShareNearby: boolean }) {
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const [anonymous, setAnonymous] = useState(true);
  const [shareNearby, setShareNearby] = useState(canShareNearby);
  const [intent, setIntent] = useState<NoteIntent>("share");
  const care = useMemo(() => needsCare(chosen, `${summary}\n${details}`), [chosen, summary, details]);

  function toggle(slug: string) {
    setChosen((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }

  return (
    <form action={createPost} className="paper grid gap-5 rounded-3xl p-5">
      <input type="hidden" name="anonymous" value={anonymous ? "1" : "0"} />
      <input type="hidden" name="nearby" value={shareNearby ? "1" : "0"} />
      <input type="hidden" name="intent" value={intent} />
      {chosen.map((slug) => (
        <input key={slug} type="hidden" name="tags" value={slug} />
      ))}
      <fieldset>
        <legend className="text-sm font-medium">What is this note for?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {noteIntents.map((item) => {
            const on = intent === item.id;
            return (
              <label key={item.id} className={`cursor-pointer rounded-full px-3 py-1.5 text-sm ${on ? "bg-[#1C1C1E] text-white" : "bg-[#F4EFE4] text-[#1C1C1E]"}`}>
                <input type="radio" name="intent-choice" value={item.id} checked={on} onChange={() => setIntent(item.id)} className="sr-only" />
                {item.label}
              </label>
            );
          })}
        </div>
        {intent === "prayer" ? <p className="mt-2 text-[13px] leading-snug text-[#6E6E73]">This also sits on the prayer wall. People can tap “I prayed” without leaving a reply.</p> : null}
        {intent === "journal" ? <p className="mt-2 text-[13px] leading-snug text-[#6E6E73]">Journaling here is still shared. People can read it in the feed under your quiet name. A private page stays in Journal.</p> : null}
      </fieldset>
      <div>
        <Label htmlFor="summary">A short note</Label>
        <Textarea id="summary" name="summary" required maxLength={appConfig.summaryMaxChars} value={summary} onChange={(event) => setSummary(event.target.value)} className="mt-2 min-h-28 bg-card" placeholder="What are you carrying today?" />
        <p className="mt-1 text-xs text-muted-foreground">
          {appConfig.summaryMaxChars - summary.length} characters left. About a few sentences.
        </p>
      </div>
      <div>
        <Label htmlFor="details">More, if you want</Label>
        <Textarea id="details" name="details" maxLength={appConfig.detailsMaxChars} value={details} onChange={(event) => setDetails(event.target.value)} className="mt-2 min-h-32 bg-card" placeholder="The longer part can wait. Leave it empty if the short note is enough." />
      </div>
      <div>
        <p className="text-sm font-medium">Situations, if any fit</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const on = chosen.includes(tag.slug);
            return (
              <button key={tag.slug} type="button" onClick={() => toggle(tag.slug)} className={`rounded-full px-3 py-1.5 text-sm ${on ? "bg-primary text-primary-foreground" : "bg-secondary"}`} aria-pressed={on}>
                {tag.label}
              </button>
            );
          })}
        </div>
      </div>
      {care ? <CrisisNote /> : null}
      <a href="/help" className="text-[15px] text-[#2C4A7A]">Need help now</a>
      {canShareNearby ? (
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={shareNearby} onChange={(event) => setShareNearby(event.target.checked)} className="mt-1" />
          <span>Count this note as nearby. People only see the word Nearby, never where you are.</span>
        </label>
      ) : null}
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} className="mt-1" />
        <span>Share as {alias}.</span>
      </label>
      <Button type="submit" className="h-11 w-fit rounded-full px-5">
        Set it down
      </Button>
    </form>
  );
}
