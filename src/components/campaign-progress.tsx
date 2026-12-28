import { getCampaign } from "@/lib/content";
import { formatPLN } from "@/lib/data";
import { milestoneDate, progress } from "@/lib/milestone";
import { cn } from "@/lib/utils";

export async function CampaignProgress({ className, compact }: { className?: string; compact?: boolean }) {
  const campaign = await getCampaign();
  if (!campaign) return null;
  const { percent, missing } = progress(campaign);
  return (
    <div className={className}>
      <p className={cn("font-serif leading-[1.2] font-normal text-ink [font-variant-numeric:lining-nums]", compact ? "text-[1.75rem] sm:text-[2.125rem]" : "text-[1.875rem] sm:text-[2.375rem]")}>
        {missing > 0 ? (
          <>
            Brakuje nam jeszcze <span className="font-semibold whitespace-nowrap text-royal">{formatPLN(missing)}</span>
          </>
        ) : (
          "Mamy już całą kwotę. Bóg zapłać!"
        )}
      </p>
      <p className="mt-1 text-[0.9375rem] text-muted-ink">
        z całej kwoty {formatPLN(campaign.goal)}, stan na {milestoneDate({ date: campaign.asOf, approximate: false })}
      </p>
      <div
        className="relative mt-5 h-px bg-ink/25"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-label={`Zebrano ${formatPLN(campaign.raised)} z ${formatPLN(campaign.goal)}`}
      >
        <div className="absolute inset-y-[-1.5px] left-0 bg-gilt" style={{ width: `${percent}%` }} />
        <div className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gilt" style={{ left: `${percent}%` }} />
      </div>
    </div>
  );
}
