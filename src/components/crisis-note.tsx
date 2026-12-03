import { appConfig } from "@/config/app";

export function CrisisNote() {
  return (
    <aside className="mt-3 rounded-[12px] bg-[#F2F2F7] px-3 py-3 text-[13px] leading-snug text-[#1C1C1E]">
      If you might be in danger, local help is at{" "}
      <a className="text-[#007AFF]" href={appConfig.crisisUrl} target="_blank" rel="noreferrer">
        findahelpline.com
      </a>
      .
    </aside>
  );
}
