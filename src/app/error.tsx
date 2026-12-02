"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="paper rounded-3xl p-6">
      <h1 className="font-heading text-3xl">Something paused</h1>
      <p className="mt-2 text-muted-foreground">The page did not finish loading. You can try again. Nothing is wrong with you.</p>
      <button type="button" onClick={reset} className="mt-4 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">
        Try again
      </button>
    </div>
  );
}
