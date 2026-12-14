import { campaign, formatPLN } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CampaignProgress({ className, compact, tone = "ink" }: { className?: string; compact?: boolean; tone?: "ink" | "paper" }) {
  const pct = Math.min(100, (campaign.raised / campaign.goal) * 100);
  const paper = tone === "paper";
  return (
    <div className={className}>
      <p className={cn("leading-[1.25] font-light", compact ? "text-[1.375rem] sm:text-[1.75rem]" : "text-[1.5rem] sm:text-[2rem]", paper ? "text-paper" : "text-ink")}>
        Brakuje nam jeszcze <span className="font-normal whitespace-nowrap">{formatPLN(campaign.goal - campaign.raised)}</span>
      </p>
      <p className={cn("mt-1 text-[0.9375rem]", paper ? "text-paper/70" : "text-muted-ink")}>z całej kwoty {formatPLN(campaign.goal)}</p>
      <div
        className={cn("relative mt-5 h-px", paper ? "bg-paper/30" : "bg-ink/25")}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={campaign.goal}
        aria-valuenow={campaign.raised}
        aria-label={`Zebrano ${formatPLN(campaign.raised)} z ${formatPLN(campaign.goal)}`}
      >
        <div className="absolute inset-y-[-1.5px] left-0 bg-clay" style={{ width: `${pct}%` }} />
        <div className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-clay" style={{ left: `${pct}%` }} />
      </div>
    </div>
  );
}
