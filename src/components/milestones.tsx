import Link from "next/link";

import { getMilestones } from "@/lib/content";
import { milestoneDate, timeline } from "@/lib/milestone";
import { cn } from "@/lib/utils";

export async function Milestones({ className }: { className?: string }) {
  const milestones = timeline(await getMilestones());
  if (milestones.length === 0) return null;
  return (
    <ol className={cn("grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-6", className)}>
      {milestones.map((m) => {
        const done = m.status === "done";
        return (
          <li key={m.slug} className={cn("border-t-2 pt-4 pb-6", done ? "border-clay" : "border-line")}>
            <p className={cn("leading-snug", done ? "text-ink" : "text-muted-ink")}>
              {done ? (
                <Link href={`/postepy/${m.slug}`} className="link-draw pb-0.5">
                  {m.title}
                  <span className="sr-only"> (zrobione)</span>
                </Link>
              ) : (
                m.title
              )}
            </p>
            <p className="mt-1 text-sm text-muted-ink">{milestoneDate(m)}</p>
          </li>
        );
      })}
    </ol>
  );
}
