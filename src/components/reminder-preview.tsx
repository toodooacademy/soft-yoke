import { appConfig } from "@/config/app";
import { PlainWords } from "@/components/plain-words";

export function ReminderPreview({
  reference,
  text,
  plain,
  plainNote,
  circle,
}: {
  reference: string;
  text: string;
  plain?: string;
  plainNote?: string | null;
  circle: string | null;
}) {
  return (
    <div>
      <p className="mt-4 text-[12px] font-semibold tracking-[0.06em] text-[#8E8E93]">WIDGET PREVIEW</p>
      <article className="mt-2 rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,.06)]">
        <div className="flex items-center gap-2">
          <img src="/brand/icon-1024-rounded.svg" alt="" width={22} height={22} className="size-[22px]" />
          <p className="text-[13px] font-semibold">{appConfig.name}</p>
        </div>
        <p className="mt-3 text-[12px] font-semibold text-[#007AFF]">{reference}</p>
        <p className="mt-1 text-[15px] leading-[1.35]">{text}</p>
        {plain ? <PlainWords plain={plain} note={plainNote} reference={reference} tone="ios" /> : null}
        <p className="mt-3 text-[15px] text-[#6E6E73]">
          {circle ? `${circle}: a check-in is open if you want it. Nothing is waiting on you.` : "No circle check-in is waiting. Nothing is waiting on you."}
        </p>
      </article>
    </div>
  );
}
