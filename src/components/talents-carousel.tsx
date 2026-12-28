"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { TalentCard } from "@/components/talent-card";
import { talentCount, type Talent } from "@/lib/talent";

const COUNT = 5;

function pickRandom(list: Talent[], n: number) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export function TalentsCarousel({ talents }: { talents: Talent[] }) {
  const track = useRef<HTMLDivElement>(null);
  // the server render uses a stable order; shuffling after mount avoids a hydration mismatch
  const [items, setItems] = useState(() => talents.slice(0, COUNT));
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const id = requestAnimationFrame(() => setItems(pickRandom(talents, COUNT)));
    return () => cancelAnimationFrame(id);
  }, [talents]);

  const updateEdges = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-slide]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={track}
        onScroll={updateEdges}
        // a horizontal scroller clips on both axes, so the padding leaves room for the hover lift and shadow;
        // on desktop the side padding stays below the gap so the next card (and its ring) does not peek in
        className="-mx-5 -mt-3 -mb-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-3 pb-12 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-4 lg:scroll-px-4 lg:px-4"
        aria-label="Wybrane talenty"
      >
        {items.map((t) => (
          <div key={t.code} data-slide className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
            <TalentCard talent={t} />
          </div>
        ))}
        <div data-slide className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
          <Link
            href="/talenty"
            className="group flex h-full min-h-[18rem] flex-col justify-between rounded-3xl bg-royal p-6 text-paper transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="flex size-9 items-center justify-center self-end rounded-full bg-paper/10 transition-colors group-hover:bg-gilt-light group-hover:text-royal-deep">
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-heading text-[2.5rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                {talents.length}
              </span>
              <span className="mt-2 block font-heading text-[1.375rem] leading-tight font-semibold tracking-[-0.02em]">
                {talentCount(talents.length).replace(/^\d+ /, "")} w giełdzie
              </span>
              <span className="mt-2 block text-[0.9375rem] text-paper/70">Przeglądaj wszystkie</span>
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-4 hidden justify-end gap-2 lg:flex">
        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={edges.start}
          aria-label="Poprzednie talenty"
          className="flex size-11 items-center justify-center rounded-full ring-1 ring-line transition-colors hover:bg-ink/[0.05] disabled:opacity-35"
        >
          <ArrowLeftIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          disabled={edges.end}
          aria-label="Następne talenty"
          className="flex size-11 items-center justify-center rounded-full ring-1 ring-line transition-colors hover:bg-ink/[0.05] disabled:opacity-35"
        >
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
