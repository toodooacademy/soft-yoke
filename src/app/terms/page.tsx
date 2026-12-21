import type { Metadata } from "next";
import Link from "next/link";
import { appConfig } from "@/config/app";
import { Hero, PageKicker } from "@/components/magazine";
import { LegalLinks } from "@/components/legal-links";

export const metadata: Metadata = { title: "Community Guidelines" };

export default function TermsPage() {
  return (
    <div className="grid gap-4">
      <PageKicker info="These guidelines are public. Joining means you agree to them and to the Privacy Policy." />
      <Hero src="/art/4-circles-header.png" kicker="TOGETHER" title="Community Guidelines & Terms" compact />
      <article className="ios-card grid gap-3 p-4 text-[15px] leading-snug text-[#1C1C1E]">
        <p>
          {appConfig.name} is a faith-based peer room. People share short notes, sit in small circles, and read scripture together. Be gentle.
        </p>
        <p>
          <strong>Zero tolerance.</strong> Objectionable content and abusive users are not allowed. That includes threats, harassment, hate, sexual exploitation, and content that tries to harm someone. We do not look the other way.
        </p>
        <p>
          <strong>Not a crisis or medical service.</strong> {appConfig.name} is peer support. It is not a doctor, a counselor on call, or a crisis line. If you might be in danger, use the lines on <Link href="/help" className="text-[#2C4A7A]">Help</Link> or <a className="text-[#2C4A7A]" href={appConfig.crisisUrl}>findahelpline.com</a>.
        </p>
        <p>
          <strong>Report.</strong> On a note or a reply, choose Report. That goes to caretakers. The person is not told who asked for a look.
        </p>
        <p>
          <strong>Block.</strong> You can block another quiet name. Their notes and replies disappear from your view right away. The You tab lists people you blocked, and you can unblock them there. They are not notified.
        </p>
        <p>
          <strong>Caretakers.</strong> Caretakers can review reports and hide notes or replies that break these guidelines. Serious abuse can also end an account.
        </p>
        <p>
          By creating a quiet name you agree to these guidelines and the <Link href="/privacy" className="text-[#2C4A7A]">Privacy Policy</Link>.
        </p>
        <p>
          Questions: <a className="text-[#2C4A7A]" href={`mailto:${appConfig.supportEmail}`}>{appConfig.supportEmail}</a>
        </p>
      </article>
      <LegalLinks />
    </div>
  );
}
