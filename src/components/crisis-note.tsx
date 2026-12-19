import Link from "next/link";
import { appConfig } from "@/config/app";
import { careLines } from "@/config/helplines";

export function CrisisNote({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`rounded-[12px] bg-[#F4EFE4] text-[#1C1C1E] ${compact ? "px-3 py-2.5 text-[12px] leading-snug" : "px-3 py-3 text-[13px] leading-snug"}`}
    >
      <p className={compact ? "font-semibold" : "text-[14px] font-semibold"}>
        If you are thinking of ending your life, please reach someone now.
      </p>
      <p className={`mt-1 text-[#3F362C] ${compact ? "text-[12px]" : "text-[13px]"}`}>
        This room can sit with you. It is not a crisis service. These lines are open, and you do not have to explain everything first.
      </p>
      <ul className={`mt-2 grid gap-1 ${compact ? "text-[12px]" : "text-[13px]"}`}>
        {careLines.map((line) => (
          <li key={line.label}>
            <span className="font-semibold">{line.label}:</span> {line.detail}
          </li>
        ))}
      </ul>
      <p className={`mt-2 ${compact ? "text-[12px]" : "text-[13px]"}`}>
        <Link href="/help" className="text-[#2C4A7A]">
          Help page
        </Link>
        {" · "}
        <a className="text-[#2C4A7A]" href={appConfig.crisisUrl} target="_blank" rel="noreferrer">
          International crisis lines
        </a>
      </p>
    </aside>
  );
}
