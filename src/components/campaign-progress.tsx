import { campaign, formatPLN } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CampaignProgress({
  tone = "dark",
  className,
  extra = 0,
}: {
  tone?: "dark" | "light";
  className?: string;
  extra?: number;
}) {
  const raised = campaign.raised + extra;
  const pct = Math.min(100, (raised / campaign.goal) * 100);
  const light = tone === "light";
  return (
    <div className={className}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p>
          <span className={cn("font-display text-3xl sm:text-4xl", light ? "gold-text" : "text-lapis-deep")}>
            {formatPLN(raised)}
          </span>
          <span className={cn("ml-2", light ? "text-sky/80" : "text-muted-foreground")}>
            z {formatPLN(campaign.goal)}
          </span>
        </p>
        <p className={cn("font-display text-lg", light ? "text-gold-light" : "text-gold-deep")}>
          {pct.toFixed(0)}%
        </p>
      </div>
      <div
        className={cn(
          "mt-3 h-4 overflow-hidden rounded-full border",
          light ? "border-gold-light/40 bg-ivory/10" : "border-gold/40 bg-secondary",
        )}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={campaign.goal}
        aria-valuenow={raised}
        aria-label="Postęp zbiórki"
      >
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#8a6620,#c2973f_50%,#f0d68e)] transition-[width] duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className={cn("mt-2 text-sm", light ? "text-sky/75" : "text-muted-foreground")}>
        {campaign.donors} darczyńców · zbiórka trwa do poświęcenia kaplicy
      </p>
    </div>
  );
}
