import { Cta } from "@/components/cta";
import { cn } from "@/lib/utils";

export function ProgressSignup({ tone = "default", className }: { tone?: "default" | "inverse"; className?: string }) {
  const inverse = tone === "inverse";
  return (
    <div
      id="newsletter"
      className={cn(
        "grid scroll-mt-24 gap-8 border p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14",
        inverse ? "border-line-inverse bg-royal" : "border-line-gilt bg-card",
        className,
      )}
    >
      <div>
        <p className={cn("eyebrow", inverse && "text-gilt-light!")}>Wieści o postępach</p>
        <h2 className={cn("mt-4 text-[2rem] leading-[1.1] font-normal sm:text-[2.5rem]", inverse ? "text-paper" : "text-ink")}>
          Chcesz wiedzieć, <span className={cn("script script-inline", inverse ? "text-gilt-light" : "text-clay")}>co dalej?</span>
        </h2>
        <p className={cn("mt-4 max-w-md", inverse ? "text-paper/75" : "text-ink-soft")}>
          Wyślemy Ci krótki list, gdy przy kapliczce coś się wydarzy: ile zebraliśmy, co już zrobione i gdzie przyda się pomoc.
        </p>
      </div>
      <div className="lg:justify-self-end">
        <Cta href="/dolacz#zgloszenie" variant={inverse ? "inverse" : "default"}>
          Zapisz się na wieści
        </Cta>
      </div>
    </div>
  );
}
