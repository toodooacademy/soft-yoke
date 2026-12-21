import type { Metadata } from "next";
import Link from "next/link";
import { appConfig } from "@/config/app";
import { Hero, PageKicker } from "@/components/magazine";
import { LegalLinks } from "@/components/legal-links";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="grid gap-4">
      <PageKicker info="This page is public. You can read it before you create a quiet name." />
      <Hero src="/art/8-signin-hero-no-text.png" kicker="PRIVACY" title="Privacy Policy" compact />
      <article className="ios-card grid gap-3 p-4 text-[15px] leading-snug text-[#1C1C1E]">
        <p>
          {appConfig.name} is a small peer-support room. This page says, in plain words, what we keep and what we do not.
        </p>
        <p>
          <strong>Quiet names.</strong> Other people see the quiet name you chose, and an abstract portrait. They do not see your email.
        </p>
        <p>
          <strong>Private account.</strong> Your email, password, and recovery answer are private. The password and the recovery answer are stored as hashes, not as the words you typed. Your private name is visible to you and to caretakers if a report needs care.
        </p>
        <p>
          <strong>Nearby, if you opt in.</strong> Location is off until you turn it on. If you do, we store a rounded area (a coarse cell), never an exact place, a street, or a pin. Other people only see the word Nearby. You can turn this off on the You tab.
        </p>
        <p>
          <strong>What else is stored.</strong> Notes, replies, journal entries, circle membership, and similar things you write, so the room can show them back to you. A session cookie keeps you signed in on this device.
        </p>
        <p>
          <strong>No ads. No selling.</strong> We do not show ads, and we do not sell your data.
        </p>
        <p>
          <strong>Delete your account.</strong> On the You tab, choose Delete my account. After you confirm, we permanently delete the account, its sessions, and the personal data tied to it, then sign you out.
        </p>
        <p>
          Questions: <a className="text-[#2C4A7A]" href={`mailto:${appConfig.supportEmail}`}>{appConfig.supportEmail}</a>
        </p>
        <p>
          Also see the <Link href="/terms" className="text-[#2C4A7A]">Community Guidelines & Terms</Link> and <Link href="/support" className="text-[#2C4A7A]">Support</Link>.
        </p>
      </article>
      <LegalLinks />
    </div>
  );
}
