"use client";

import { useMemo, useState } from "react";
import { SearchIcon, SearchXIcon } from "lucide-react";

import { TalentCard } from "@/components/talent-card";
import { Cta } from "@/components/cta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { talentCategories, talents, type TalentCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

export function TalentsCatalog() {
  const [category, setCategory] = useState<TalentCategory | "Wszystkie">("Wszystkie");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return talents.filter(
      (t) =>
        (category === "Wszystkie" || t.category === category) &&
        (!q || `${t.title} ${t.summary} ${t.area} ${t.author}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const chips: (TalentCategory | "Wszystkie")[] = ["Wszystkie", ...talentCategories];

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-ink" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj: korepetycje, ogród, ciasto…"
            aria-label="Szukaj talentów"
            className="h-12 rounded-full bg-card pl-11 text-base"
          />
        </div>
        <Cta href="/talenty/dodaj">Dodaj swój talent</Cta>
      </div>
      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2" role="group" aria-label="Kategorie">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "h-11 shrink-0 rounded-full border px-5 text-[0.9375rem] transition-colors",
              category === c ? "border-ink bg-ink text-linen" : "border-line-strong text-ink hover:border-ink/50",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TalentCard key={t.code} talent={t} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-line-strong px-6 py-16 text-center">
          <SearchXIcon className="size-8 text-muted-ink" strokeWidth={1.5} />
          <p className="mt-4 font-display text-[1.75rem] text-ink">Nie ma jeszcze takiego talentu</p>
          <p className="mt-2 max-w-md text-muted-ink">
            Może to Ty masz umiejętność, której szukasz? Zgłoś ją — po akceptacji pojawi się w katalogu.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" size="xl" className="rounded-full" onClick={() => { setCategory("Wszystkie"); setQuery(""); }}>
              Wyczyść filtry
            </Button>
            <Cta href="/talenty/dodaj">Dodaj talent</Cta>
          </div>
        </div>
      )}
    </div>
  );
}
