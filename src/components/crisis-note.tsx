import { appConfig } from "@/config/app";

export function CrisisNote() {
  return (
    <aside className="rounded-3xl border border-destructive/20 bg-accent/50 px-4 py-4 text-sm leading-relaxed">
      <p className="font-heading text-lg">If you might be in danger</p>
      <p className="mt-1">
        You deserve care from people trained for that. This community is not a crisis service. A worldwide directory of local help is at{" "}
        <a className="underline" href={appConfig.crisisUrl} target="_blank" rel="noreferrer">
          findahelpline.com
        </a>
        . You do not have to explain yourself to use it.
      </p>
    </aside>
  );
}
