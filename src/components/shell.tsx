"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, House, Library, Plus, Users } from "lucide-react";
import { BrandWordmark } from "@/components/brand-wordmark";
import { PersonGlyph } from "@/components/identity";

const tabs = [
  { href: "/", label: "Feed", icon: House, match: (path: string) => path === "/" || path.startsWith("/post") || path.startsWith("/compose") },
  { href: "/circles", label: "Circles", icon: Users, match: (path: string) => path.startsWith("/circles") },
  { href: "/sessions", label: "Listen", icon: BookOpen, match: (path: string) => path.startsWith("/sessions") },
  { href: "/library", label: "Library", icon: Library, match: (path: string) => path.startsWith("/library") },
  { href: "/profile/me", label: "You", icon: null, match: (path: string) => ["/profile", "/notifications", "/admin", "/journal", "/thanks", "/reminders", "/help"].some((prefix) => path.startsWith(prefix)) },
];

export function AppShell({
  profileHref,
  unread,
  signedIn,
  children,
}: {
  identityName?: string | null;
  profileHref?: string;
  unread: number;
  signedIn: boolean;
  isAdmin?: boolean;
  children: ReactNode;
}) {
  const path = usePathname();
  const ownBar = /^\/sessions\/[^/]+$/.test(path) || /^\/circles\/(?!new$)[^/]+$/.test(path);
  const library = path.startsWith("/library");
  const youHref = signedIn ? profileHref ?? "/profile/me" : "/login";

  return (
    <div className={library ? "library-room min-h-dvh text-[#1C1C1E]" : "min-h-dvh bg-[#F3F1EC] text-[#1C1C1E]"}>
      {ownBar ? null : (
        <header className={`${library ? "library-frost" : "frost"} sticky top-0 z-40 border-b border-[rgba(60,60,67,0.12)]`}>
          <div className="mx-auto flex h-[52px] w-full max-w-[480px] items-center px-4">
            {path === "/login" ? null : (
              <Link href="/" className="flex h-full items-center">
                <BrandWordmark height={30} />
              </Link>
            )}
            <Link
              href={signedIn ? "/compose" : "/login"}
              aria-label="New note"
              className="ml-auto grid size-8 place-items-center rounded-full bg-[#2C4A7A] text-white ring-2 ring-[#D9A441]"
            >
              <Plus size={18} strokeWidth={2.4} />
            </Link>
          </div>
        </header>
      )}
      <main className={`mx-auto w-full max-w-[480px] overflow-x-hidden px-5 pb-28 ${ownBar ? "pt-0" : "pt-4"}`}>{children}</main>
      <nav className={`${library ? "library-frost" : "frost"} fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(60,60,67,0.12)]`}>
        <div className="mx-auto grid h-[70px] w-full max-w-[480px] grid-cols-5 px-1 pb-1">
          {tabs.map((tab) => {
            const href = tab.label === "You" ? youHref : tab.href;
            const active = tab.match(path);
            const Icon = tab.icon;
            return (
              <Link key={tab.label} href={href} className="relative flex flex-col items-center justify-center gap-0.5">
                {Icon ? (
                  <Icon size={22} strokeWidth={1.75} color={active ? "#2C4A7A" : "#8E8E93"} />
                ) : (
                  <PersonGlyph size={25} color={active ? "#2C4A7A" : "#8E8E93"} />
                )}
                <span className="text-[10px] leading-none" style={{ color: active ? "#2C4A7A" : "#8E8E93" }}>
                  {tab.label}
                </span>
                {active ? <span className="mt-0.5 h-0.5 w-4 rounded-full bg-[#D9A441]" /> : <span className="mt-0.5 h-0.5 w-4" />}
                {tab.label === "You" && unread > 0 ? (
                  <span className="absolute top-1.5 right-[calc(50%-16px)] min-w-4 rounded-full bg-[#2C4A7A] px-1 text-center text-[9px] font-semibold text-white">
                    {unread}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
