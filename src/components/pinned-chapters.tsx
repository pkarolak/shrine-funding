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
};

export function PinnedChapters({
  title,
  lead,
  chapters,
  footer,
  className,
}: {
  title: React.ReactNode;
  lead: string;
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
      <div className="container-page grid gap-12 py-24 live:sticky live:top-0 live:h-svh live:grid-cols-12 live:content-center live:gap-0 live:py-0 live:pt-[4.5rem]">
        <div className="live:col-span-5">
          <h2 className="font-display text-[2.5rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-[3.5rem]">{title}</h2>
          <p className="mt-5 max-w-md text-lg text-muted-ink">{lead}</p>
          <ol className="mt-10 grid gap-8 live:gap-6">
            {chapters.map((c, i) => {
              const on = i === active;
              return (
                <li
                  key={c.title}
                  className={cn(
                    "grid gap-5 border-t border-line pt-6 sm:grid-cols-2 sm:gap-8 live:grid-cols-1 live:gap-0 live:border-t-0 live:border-l-2 live:pt-0 live:pl-6 live:transition-colors live:duration-300",
                    on ? "live:border-harbour" : "live:border-line",
                  )}
                >
                  <div>
                    <p className="eyebrow">{c.kicker}</p>
                    <h3
                      className={cn(
                        "mt-2 text-[1.3125rem] leading-snug font-medium tracking-[-0.01em] live:transition-colors live:duration-300",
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
                      <p className="min-h-0 overflow-hidden text-ink-soft live:max-w-[46ch]">
                        <span className="block pt-2">{c.text}</span>
                      </p>
                    </div>
                  </div>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl sm:aspect-[4/3] live:hidden">
                    <Image src={c.image} alt={c.alt} fill sizes="(min-width: 640px) 45vw, 90vw" className="object-cover" />
                  </div>
                </li>
              );
            })}
          </ol>
          {footer && <div className="mt-10">{footer}</div>}
        </div>
        <div className="relative hidden aspect-[4/5] max-h-[calc(100svh-8.5rem)] w-full justify-self-end overflow-hidden rounded-xl live:col-span-6 live:col-start-7 live:block">
          {chapters.map((c, i) => (
            <div
              key={c.image}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 transition-[opacity,transform] duration-[480ms,900ms] ease-[ease,cubic-bezier(0.16,1,0.3,1)]",
                i === active ? "z-10 scale-100 opacity-100" : "scale-[1.03] opacity-0",
              )}
            >
              <Image src={c.image} alt={i === active ? c.alt : ""} fill sizes="45vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
