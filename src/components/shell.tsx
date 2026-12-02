import type { ReactNode } from "react";
import Link from "next/link";
import { appConfig } from "@/config/app";
import { logout } from "@/actions/auth";
import { GentleAvatar } from "@/components/identity";
import type { Identity } from "@/lib/identity";

const links = [
  { href: "/", label: "Feed" },
  { href: "/circles", label: "Circles" },
  { href: "/sessions", label: "Listen" },
  { href: "/library", label: "Library" },
];

export function AppShell({
  identity,
  profileHref,
  unread,
  isAdmin,
  children,
}: {
  identity: Identity | null;
  profileHref?: string;
  unread: number;
  isAdmin?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-4 px-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-sm text-primary-foreground">♡</span>
            <span className="font-heading text-lg whitespace-nowrap text-foreground sm:text-xl">{appConfig.name}</span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {identity ? (
              <>
                <Link href="/notifications" className="relative rounded-full px-3 py-1.5 text-sm hover:bg-secondary" aria-label="Notifications">
                  Notes
                  {unread > 0 ? (
                    <span className="ml-1 inline-flex min-w-5 justify-center rounded-full bg-accent px-1.5 text-xs text-accent-foreground">
                      {unread}
                    </span>
                  ) : null}
                </Link>
                {isAdmin ? (
                  <Link href="/admin" className="hidden rounded-full px-3 py-1.5 text-sm text-muted-foreground hover:bg-secondary sm:inline">
                    Care
                  </Link>
                ) : null}
                <Link href={profileHref ?? "/profile/me"} className="flex items-center gap-2 rounded-full py-1 pr-2 pl-1 hover:bg-secondary">
                  <GentleAvatar seed={identity.avatarSeed} size={32} />
                  <span className="hidden max-w-32 truncate text-sm sm:inline">{identity.name}</span>
                </Link>
                <form action={logout}>
                  <button className="rounded-full px-2 py-1 text-sm text-muted-foreground hover:text-foreground" type="submit">
                    Leave
                  </button>
                </form>
              </>
            ) : (
              <Link href="/login" className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">
                Enter
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 md:pb-16">{children}</main>
      <footer className="mx-auto hidden max-w-5xl px-4 pb-10 text-sm text-muted-foreground md:block">
        <p>
          {appConfig.name} is peer support, not a clinic or a crisis service. If you are in danger, please use local emergency help. A worldwide directory lives at{" "}
          <a className="underline" href={appConfig.crisisUrl} target="_blank" rel="noreferrer">
            findahelpline.com
          </a>
          .
        </p>
        <p className="mt-2">You can add this to your phone’s home screen. It is a quiet app, not a race.</p>
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/95 backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 px-2 py-2 text-center text-xs">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-2xl px-1 py-2 text-muted-foreground">
              {link.label}
            </Link>
          ))}
          <Link href={identity ? profileHref ?? "/profile/me" : "/login"} className="rounded-2xl px-1 py-2 text-muted-foreground">
            You
          </Link>
        </div>
      </nav>
    </div>
  );
}
