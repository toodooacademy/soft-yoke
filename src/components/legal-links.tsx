import Link from "next/link";

const links = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Community Guidelines" },
  { href: "/support", label: "Support" },
];

export function LegalLinks({ className = "text-[15px] text-[#2C4A7A]" }: { className?: string }) {
  return (
    <nav aria-label="Legal and support" className="flex flex-wrap gap-x-4 gap-y-1">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className={className}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
