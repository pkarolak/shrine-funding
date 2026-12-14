"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type Chapter = {
  kicker: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  etching?: boolean;
};

function ChapterVisual({ c, sizes, className }: { c: Chapter; sizes: string; className?: string }) {
  if (c.etching) {
    return (
      <div className={cn("stars-light absolute inset-0 flex items-center justify-center bg-sand", className)}>
        <Image src={c.image} alt={c.alt} fill sizes={sizes} className="object-contain p-[12%]" />
      </div>
    );
  }
  return (
    <div className={cn("archival absolute inset-0", className)}>
      <Image src={c.image} alt={c.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

export function PinnedChapters({
  header,
  chapters,
  footer,
  className,
}: {
  header: React.ReactNode;
  chapters: Chapter[];
  footer?: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      const p = Math.min(0.999, Math.max(0, -rect.top / travel));
      setActive(Math.floor(p * chapters.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [chapters.length]);

  return (
    <section ref={ref} className={cn("relative live:h-[300svh]", className)}>
      <div className="container-page grid gap-12 py-24 live:sticky live:top-0 live:h-svh live:grid-cols-12 live:content-center live:gap-0 live:py-0 live:pt-[4.25rem]">
        <div className="live:col-span-5">
          {header}
          <ol className="mt-10 grid gap-8 live:gap-5">
            {chapters.map((c, i) => {
              const on = i === active;
              return (
                <li
                  key={c.title}
                  className={cn(
                    "grid gap-5 border-t border-line pt-6 sm:grid-cols-2 sm:gap-8 live:grid-cols-[3rem_1fr] live:gap-4 live:pt-5",
                    on ? "live:border-clay" : "live:border-line",
                  )}
                >
                  <span
                    className={cn(
                      "figure hidden text-[2rem] leading-none live:block live:transition-colors live:duration-300",
                      on ? "text-clay" : "text-muted-ink/50",
                    )}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="eyebrow text-[0.8125rem]!">{c.kicker}</p>
                    <h3
                      className={cn(
                        "mt-1 text-[1.375rem] leading-snug font-normal live:transition-colors live:duration-300",
                        on ? "text-ink" : "live:text-muted-ink",
                      )}
                    >
                      {c.title}
                    </h3>
                    <div
                      className={cn(
                        "grid grid-rows-[1fr] live:transition-[grid-template-rows,opacity] live:duration-500",
                        on ? "live:grid-rows-[1fr] live:opacity-100" : "live:grid-rows-[0fr] live:opacity-0",
                      )}
                    >
                      <p className="min-h-0 overflow-hidden text-ink-soft live:max-w-[44ch]">
                        <span className="block pt-2">{c.text}</span>
                      </p>
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/3] live:hidden">
                    <ChapterVisual c={c} sizes="(min-width: 640px) 45vw, 90vw" />
                  </div>
                </li>
              );
            })}
          </ol>
          {footer && <div className="mt-10">{footer}</div>}
        </div>
        <div className="relative hidden aspect-[4/5] max-h-[calc(100svh-8rem)] w-full justify-self-end live:col-span-6 live:col-start-7 live:block">
          <div className="absolute -top-5 -right-5 bottom-5 left-5 border border-clay/50" aria-hidden="true" />
          <div className="absolute inset-0 overflow-hidden">
            {chapters.map((c, i) => (
              <div
                key={c.image}
                aria-hidden={i !== active}
                className={cn(
                  "absolute inset-0 transition-[opacity,transform] duration-[480ms,900ms] ease-[ease,cubic-bezier(0.16,1,0.3,1)]",
                  i === active ? "z-10 scale-100 opacity-100" : "scale-[1.03] opacity-0",
                )}
              >
                <ChapterVisual c={{ ...c, alt: i === active ? c.alt : "" }} sizes="45vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
