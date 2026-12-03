import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { helplineFor, helplines } from "@/config/helplines";
import { appConfig } from "@/config/app";

export default async function HelpPage() {
  const viewer = await getCurrentUser();
  const mine = helplineFor(viewer?.country);
  return (
    <div>
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Need help now</h1>
      <p className="mt-2 text-[15px] text-[#6C6C70]">
        Soft Yoke is a peer room, not a crisis service. If you might be in danger, please use a local line. You can come back here after.
      </p>
      {mine ? (
        <section className="ios-card mt-4 p-4">
          <p className="text-[13px] text-[#8E8E93]">Near {viewer?.country}</p>
          <p className="mt-1 text-[17px] font-semibold">{mine.name}</p>
          <p className="mt-1 text-[20px]">{mine.contact}</p>
          <p className="text-[13px] text-[#8E8E93]">{mine.note}</p>
        </section>
      ) : (
        <p className="mt-4 text-[15px] text-[#6C6C70]">
          {viewer?.country ? `There isn’t a number on this short list for ${viewer.country}.` : "There isn’t a matched number for this profile."}{" "}
          <a className="text-[#007AFF]" href={appConfig.crisisUrl}>findahelpline.com</a> can point you to local help. A few other countries are listed below.
        </p>
      )}
      <a href={appConfig.crisisUrl} className="mt-4 inline-flex h-11 items-center rounded-full bg-[#007AFF] px-4 text-[15px] text-white">
        Find a helpline
      </a>
      <ul className="ios-card mt-4 overflow-hidden">
        {helplines.map((line, index) => (
          <li key={line.country} className={`px-4 py-3 ${index ? "border-t border-[rgba(60,60,67,0.12)]" : ""}`}>
            <p className="text-[15px] font-semibold">{line.country}</p>
            <p className="text-[15px]">{line.name}</p>
            <p className="text-[13px] text-[#6C6C70]">{line.contact} · {line.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] text-[#8E8E93]">
        If your country is not listed, <a className="text-[#007AFF]" href={appConfig.crisisUrl}>findahelpline.com</a> can point you to local help.
      </p>
      <Link href="/profile/me" className="mt-4 inline-block text-[15px] text-[#007AFF]">Back to You</Link>
    </div>
  );
}
