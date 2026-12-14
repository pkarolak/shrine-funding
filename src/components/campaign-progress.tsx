import { campaign, formatPLN } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CampaignProgress({ className, compact, tone = "ink" }: { className?: string; compact?: boolean; tone?: "ink" | "paper" }) {
  const pct = Math.min(100, (campaign.raised / campaign.goal) * 100);
  const paper = tone === "paper";
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <p className={cn("leading-none font-light", compact ? "text-[2.25rem]" : "text-[2.75rem]", paper ? "text-paper" : "text-ink")}>
          {formatPLN(campaign.raised)}
        </p>
        <p className={cn("script text-[2rem]", paper ? "text-clay-light" : "text-clay")}>{pct.toFixed(0)}%</p>
      </div>
      <p className={cn("mt-1 text-[0.9375rem]", paper ? "text-paper/70" : "text-muted-ink")}>
        z {formatPLN(campaign.goal)} na kapliczkę
      </p>
      <div
        className={cn("relative mt-4 h-px", paper ? "bg-paper/30" : "bg-ink/25")}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={campaign.goal}
        aria-valuenow={campaign.raised}
        aria-label="Postęp zbiórki"
      >
        <div className="absolute inset-y-[-1.5px] left-0 bg-clay" style={{ width: `${pct}%` }} />
        <div className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-clay" style={{ left: `${pct}%` }} />
      </div>
      <p className={cn("mt-3 text-sm", paper ? "text-paper/70" : "text-muted-ink")}>
        {campaign.donors} darczyńców · brakuje {formatPLN(campaign.goal - campaign.raised)}
      </p>
    </div>
  );
}
