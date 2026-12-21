import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { helplineFor, helplines } from "@/config/helplines";
import { appConfig } from "@/config/app";
import { Hero, PageKicker } from "@/components/magazine";

export default async function HelpPage() {
  const viewer = await getCurrentUser();
  const mine = helplineFor(viewer?.country);
  return (
    <div>
      <PageKicker info={`${appConfig.name} is a peer room, not a crisis service. If you might be in danger, please use a local line. You can come back here after.`} />
      <Hero src="/art/8-signin-hero-no-text.png" kicker="CARE" title="Help" />
      {!viewer ? (
        <p className="mt-4 text-[15px] leading-snug text-[#6C6C70]">
          Here are free, 24-hour crisis lines around the world, or use <a className="text-[#2C4A7A]" href={appConfig.crisisUrl}>findahelpline.com</a> for local help.
        </p>
      ) : mine ? (
        <section className="ios-card mt-4 p-4">
          <p className="text-[13px] text-[#8E8E93]">Near {viewer.country}</p>
          <p className="mt-1 text-[17px] font-semibold">{mine.name}</p>
          <p className="mt-1 text-[20px]">{mine.contact}</p>
          <p className="text-[13px] text-[#8E8E93]">{mine.note}</p>
        </section>
      ) : (
        <p className="mt-4 text-[15px] text-[#6C6C70]">
          {viewer.country ? `There isn’t a number on this short list for ${viewer.country}.` : "Here are free, 24-hour crisis lines around the world, or use findahelpline.com for local help."}{" "}
          <a className="text-[#2C4A7A]" href={appConfig.crisisUrl}>findahelpline.com</a> can point you to local help. A few other countries are listed below.
        </p>
      )}
      <a href={appConfig.crisisUrl} className="mt-4 inline-flex h-11 items-center rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">
        Find a helpline
      </a>
      <ul className="ios-card mt-4 overflow-hidden">
        {helplines.map((line, index) => (
          <li key={`${line.country}-${line.name}`} className={`px-4 py-3 ${index ? "border-t border-[rgba(60,60,67,0.12)]" : ""}`}>
            <p className="text-[15px] font-semibold">{line.country}</p>
            <p className="text-[15px]">{line.name}</p>
            <p className="text-[13px] text-[#6C6C70]">{line.contact} · {line.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] text-[#8E8E93]">
        If your country is not listed, <a className="text-[#2C4A7A]" href={appConfig.crisisUrl}>findahelpline.com</a> can point you to local help.
      </p>
      <Link href="/profile/me" className="mt-4 inline-block text-[15px] text-[#2C4A7A]">Back to You</Link>
    </div>
  );
}
