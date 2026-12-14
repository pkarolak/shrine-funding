import { milestones } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Milestones({ className }: { className?: string }) {
  return (
    <ol className={cn("grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-6", className)}>
      {milestones.map((m) => (
        <li key={m.label} className={cn("border-t-2 pt-4 pb-6", m.done ? "border-clay" : "border-line")}>
          <p className={cn("leading-snug", m.done ? "text-ink" : "text-muted-ink")}>
            {m.label}
            {m.done && <span className="sr-only"> (zrobione)</span>}
          </p>
          <p className="mt-1 text-sm text-muted-ink">{m.date}</p>
        </li>
      ))}
    </ol>
  );
}
