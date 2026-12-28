"use client";

import { useMemo, useState } from "react";
import { LayoutGridIcon, PlusIcon, SearchIcon, SearchXIcon, XIcon } from "lucide-react";

import { categoryIcons, TalentCard } from "@/components/talent-card";
import { Cta } from "@/components/cta";
import { Button } from "@/components/ui/button";
import { talentCategories, talentCount, type Talent, type TalentCategory } from "@/lib/talent";
import { cn } from "@/lib/utils";

type Filter = TalentCategory | "Wszystkie";

export function TalentsCatalog({ talents }: { talents: Talent[] }) {
  const [category, setCategory] = useState<Filter>("Wszystkie");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return talents.filter(
      (t) =>
        (category === "Wszystkie" || t.category === category) &&
        (!q || `${t.title} ${t.description} ${t.area} ${t.author}`.toLowerCase().includes(q)),
    );
  }, [talents, category, query]);

  const chips: { value: Filter; count: number }[] = [
    { value: "Wszystkie", count: talents.length },
    ...talentCategories
      .map((c) => ({ value: c, count: talents.filter((t) => t.category === c).length }))
      .filter((c) => c.count > 0),
  ];

  const reset = () => {
    setCategory("Wszystkie");
    setQuery("");
  };

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-md">
          <span className="sr-only">Szukaj talentów</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-5 size-[1.125rem] -translate-y-1/2 text-muted-ink" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj: korepetycje, ogród, ciasto…"
            className="h-13 w-full rounded-full bg-card pr-12 pl-12 text-[0.9375rem] text-ink ring-1 ring-line transition-shadow outline-none placeholder:text-muted-ink focus:ring-2 focus:ring-royal/40 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Wyczyść wyszukiwanie"
              className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-ink hover:bg-ink/[0.06] hover:text-ink"
            >
              <XIcon className="size-4" />
            </button>
          )}
        </label>
        <Cta href="/talenty/dodaj" arrow={false} className="gap-2">
          <PlusIcon aria-hidden="true" />
          Dodaj swój talent
        </Cta>
      </div>

      <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Kategorie">
        {chips.map(({ value, count }) => {
          const Icon = value === "Wszystkie" ? LayoutGridIcon : categoryIcons[value];
          const active = category === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              aria-pressed={active}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-full pr-2 pl-4 text-[0.875rem] font-medium transition-colors",
                active ? "bg-royal text-paper" : "bg-ink/[0.04] text-ink-soft hover:bg-ink/[0.08] hover:text-ink",
              )}
            >
              <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {value}
              <span
                className={cn(
                  "min-w-6 rounded-full px-1.5 py-0.5 text-center text-[0.75rem] tabular-nums",
                  active ? "bg-paper/15 text-paper" : "bg-paper text-muted-ink",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-[0.875rem] text-muted-ink" aria-live="polite">
        {filtered.length === talents.length ? talentCount(talents.length) : `Znaleziono: ${filtered.length}`}
      </p>

      {filtered.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TalentCard key={t.code} talent={t} />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-3xl bg-card px-6 py-16 text-center ring-1 ring-line/70">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-ink/[0.05]">
            <SearchXIcon className="size-6 text-muted-ink" strokeWidth={1.75} />
          </span>
          <p className="mt-5 text-[1.5rem] font-semibold tracking-[-0.02em] text-ink">Nie ma jeszcze takiego talentu</p>
          <p className="mt-2 max-w-md text-muted-ink">
            Może to Ty masz umiejętność, której szukasz? Zgłoś ją, a po akceptacji pojawi się w katalogu.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" size="xl" onClick={reset}>
              Wyczyść filtry
            </Button>
            <Cta href="/talenty/dodaj">Dodaj talent</Cta>
          </div>
        </div>
      )}
    </div>
  );
}
