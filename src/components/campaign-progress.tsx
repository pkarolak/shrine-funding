import { campaign, formatPLN } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CampaignProgress({ className, compact }: { className?: string; compact?: boolean }) {
  const pct = Math.min(100, (campaign.raised / campaign.goal) * 100);
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <p className={cn("font-display leading-none tracking-[-0.01em] text-ink", compact ? "text-[2.25rem]" : "text-[2.75rem]")}>
          {formatPLN(campaign.raised)}
        </p>
        <p className="text-[0.9375rem] text-muted-ink tabular-nums">{pct.toFixed(0)}%</p>
      </div>
      <p className="mt-1 text-[0.9375rem] text-muted-ink">z {formatPLN(campaign.goal)} na kapliczkę</p>
      <div
        className="mt-4 h-1 overflow-hidden rounded-full bg-ink/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={campaign.goal}
        aria-valuenow={campaign.raised}
        aria-label="Postęp zbiórki"
      >
        <div className="h-full rounded-full bg-harbour" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-3 text-sm text-muted-ink">{campaign.donors} darczyńców · brakuje {formatPLN(campaign.goal - campaign.raised)}</p>
    </div>
  );
}
