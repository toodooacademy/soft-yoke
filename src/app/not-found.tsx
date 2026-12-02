import Link from "next/link";

export default function NotFound() {
  return (
    <div className="paper rounded-3xl p-6">
      <h1 className="font-heading text-3xl">This page has stepped away</h1>
      <p className="mt-2 text-muted-foreground">The link may be old. The rest of the room is still here.</p>
      <Link href="/" className="mt-4 inline-block text-primary underline-offset-4 hover:underline">
        Return to the feed
      </Link>
    </div>
  );
}
