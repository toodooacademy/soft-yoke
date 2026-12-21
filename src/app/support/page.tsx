import type { Metadata } from "next";
import Link from "next/link";
import { appConfig } from "@/config/app";
import { Hero, PageKicker } from "@/components/magazine";
import { LegalLinks } from "@/components/legal-links";

export const metadata: Metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <div className="grid gap-4">
      <PageKicker info="Support is open to everyone, including people who have not signed in." />
      <Hero src="/art/5-library-header.png" kicker="CARE" title="Support & Contact" compact />
      <article className="ios-card grid gap-3 p-4 text-[15px] leading-snug text-[#1C1C1E]">
        <p>
          Write to <a className="text-[#2C4A7A]" href={`mailto:${appConfig.supportEmail}`}>{appConfig.supportEmail}</a>. A person reads it. There is no rush, and no ticket number.
        </p>
        <p>
          <strong>Help with the app.</strong> Tell us what you were trying to do, and the quiet name if you have one. Include the email on the account if you need a password looked at. A caretaker can make a one-time reset code. You can also use the recovery question you chose when you joined.
        </p>
        <p>
          <strong>Report a note or a reply.</strong> Open it while you are signed in, then choose Report. Say what a caretaker should know. You can also block that quiet name so their notes and replies leave your view.
        </p>
        <p>
          <strong>Delete an account.</strong> Sign in, open the You tab, and choose Delete my account. Confirm once. The account, its sessions, and the personal data tied to it are deleted, and you are signed out.
        </p>
        <p>
          <strong>If you need someone now.</strong> {appConfig.name} is not a crisis service. Free, 24-hour lines are on <Link href="/help" className="text-[#2C4A7A]">Help</Link>.
        </p>
      </article>
      <LegalLinks />
    </div>
  );
}
