"use client";

import { useMemo, useState } from "react";
import { XIcon } from "lucide-react";

import { bricks as seedBricks, formatPLN, type Brick } from "@/lib/data";
import { useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

const GHOSTS = 90;

const brickStyle: Record<Brick["amount"], string> = {
  50: "w-9 bg-brick hover:bg-brick-light",
  100: "w-[4.75rem] bg-[#87321f] hover:bg-brick-light",
  250: "w-[4.75rem] bg-gradient-to-b from-gold-light to-gold hover:from-[#f3dc9c]",
  1000: "w-[9.75rem] bg-gradient-to-b from-[#e8dfcc] to-[#bfb193] hover:from-ivory",
};

export function BrickWall() {
  const { bricks: mine, confirmedBricks, ready } = useDemo();
  const [selected, setSelected] = useState<Brick | null>(null);

  const all = useMemo(() => {
    const own = mine.map((b) => ({ ...b, pending: !confirmedBricks.includes(b.id) }));
    return [...seedBricks, ...own];
  }, [mine, confirmedBricks]);

  return (
    <div>
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-b-lg border-4 border-gold/60 bg-lapis-deep p-4 pt-20 arch-top tracery-bg-light sm:p-8 sm:pt-28">
        <div className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 text-center">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Mur kaplicy</p>
          <p className="font-display text-2xl text-ivory">{all.length} cegiełek</p>
        </div>
        <div className="flex flex-wrap justify-center gap-1" role="list" aria-label="Cegiełki darczyńców">
          {all.map((b) => (
            <button
              key={b.id}
              type="button"
              role="listitem"
              onClick={() => setSelected(b)}
              title={b.signature}
              aria-label={`${b.signature}, ${formatPLN(b.amount)}`}
              className={cn(
                "h-5 rounded-[2px] shadow-[inset_0_-2px_0_rgb(0_0_0/0.25)] transition-transform hover:z-10 hover:scale-110 focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:outline-none",
                brickStyle[b.amount],
                b.pending && "animate-pulse outline-2 outline-offset-1 outline-gold-light outline-dashed",
                selected?.id === b.id && "ring-2 ring-ivory",
              )}
            />
          ))}
          {ready &&
            Array.from({ length: GHOSTS }, (_, i) => (
              <span
                key={`g${i}`}
                aria-hidden="true"
                className={cn(
                  "h-5 w-9 rounded-[2px] border border-dashed border-gold-light/25",
                  i >= 28 && "hidden sm:block",
                )}
              />
            ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-sky/80">
          <span className="flex items-center gap-1.5"><i className="h-3 w-5 rounded-[2px] bg-brick" /> 50 zł</span>
          <span className="flex items-center gap-1.5"><i className="h-3 w-8 rounded-[2px] bg-[#87321f]" /> 100 zł</span>
          <span className="flex items-center gap-1.5"><i className="h-3 w-8 rounded-[2px] bg-gold" /> 250 zł</span>
          <span className="flex items-center gap-1.5"><i className="h-3 w-12 rounded-[2px] bg-[#d6cbb3]" /> 1000 zł</span>
          <span className="flex items-center gap-1.5"><i className="h-3 w-5 rounded-[2px] border border-dashed border-gold-light/50" /> czeka na Ciebie</span>
        </div>
      </div>

      <div className="mx-auto mt-4 min-h-24 max-w-4xl" aria-live="polite">
        {selected ? (
          <div className="relative rounded-lg border border-gold/40 bg-ivory p-5 pr-12">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 rounded p-1 text-muted-foreground hover:text-ink"
              aria-label="Zamknij"
            >
              <XIcon className="size-5" />
            </button>
            <p className="font-display text-xs tracking-widest text-gold-deep uppercase">
              {selected.id} · {formatPLN(selected.amount)}
              {selected.pending && " · oczekuje na zaksięgowanie"}
            </p>
            <p className="mt-1 font-display text-xl text-lapis-deep">{selected.signature}</p>
            {selected.intention && (
              <p className="mt-1 font-quote text-lg text-ink/80 italic">Intencja: {selected.intention}</p>
            )}
          </div>
        ) : (
          <p className="pt-4 text-center text-muted-foreground">
            Kliknij cegiełkę, aby zobaczyć podpis i intencję darczyńcy.
          </p>
        )}
      </div>
    </div>
  );
}
