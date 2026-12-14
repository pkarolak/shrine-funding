import type { Metadata } from "next";

import { ProgressSignup } from "@/components/newsletter-form";
import { PageIntro } from "@/components/page-intro";
import { PostCard } from "@/components/post-card";
import { milestones, posts } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Postępy",
  description: "Wieści o kapliczce Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default function ProgressPage() {
  return (
    <>
      <PageIntro
        eyebrow="Postępy"
        title={
          <>
            Wieści <span className="script text-[1.4em] leading-none text-clay">o kapliczce</span>
          </>
        }
        lead="Co się wydarzyło, co przed nami i komu dziękujemy."
      >
        <ol className="mt-12 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-6">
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
      </PageIntro>
      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
        <div className="container-page mt-20">
          <ProgressSignup />
        </div>
      </section>
    </>
  );
}
