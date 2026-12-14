import type { Metadata } from "next";
import { CheckIcon } from "lucide-react";

import { PostCard } from "@/components/post-card";
import { milestones, posts } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Postępy prac",
  description: "Wieści z budowy kaplicy Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default function ProgressPage() {
  return (
    <>
      <section className="stained-glass py-16 text-ivory">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Postępy prac</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Kronika budowy</h1>
          <p className="mt-4 text-lg text-sky/90">Co się wydarzyło, co przed nami i komu dziękujemy.</p>
          <ol className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-3 lg:grid-cols-6">
            {milestones.map((m) => (
              <li
                key={m.label}
                className={cn(
                  "rounded-lg border p-3",
                  m.done ? "border-gold bg-gold/15" : "border-gold-light/25 bg-ivory/5",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full border",
                    m.done ? "border-gold bg-gold text-lapis-deep" : "border-gold-light/50",
                  )}
                >
                  {m.done && <CheckIcon className="size-3.5" />}
                </span>
                <p className="mt-2 font-display text-sm leading-snug">{m.label}</p>
                <p className="text-xs text-gold-light/80">{m.date}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
