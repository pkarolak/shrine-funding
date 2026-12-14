"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SearchIcon, SearchXIcon } from "lucide-react";

import { TalentCard } from "@/components/talent-card";
import { Button, buttonVariants } from "@/components/ui/button";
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
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-gold-deep" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj: korepetycje, ogród, ciasto…"
            aria-label="Szukaj talentów"
            className="h-12 bg-ivory pl-10 text-base"
          />
        </div>
        <Link href="/talenty/dodaj" className={cn(buttonVariants({ size: "xl" }), "font-display uppercase")}>
          Dodaj swój talent
        </Link>
      </div>
      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2" role="group" aria-label="Kategorie">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "h-10 shrink-0 rounded-full border px-4 text-[0.95rem] transition-colors",
              category === c ? "border-lapis bg-lapis text-ivory" : "border-gold/40 bg-ivory text-ink hover:border-gold",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TalentCard key={t.code} talent={t} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-lg border border-dashed border-gold/50 bg-ivory px-6 py-14 text-center">
          <SearchXIcon className="size-10 text-gold-deep" />
          <p className="mt-4 font-display text-xl text-lapis-deep">Nie ma jeszcze takiego talentu</p>
          <p className="mt-2 max-w-md text-muted-foreground">
            Może to Ty masz umiejętność, której szukasz? Zgłoś ją — po akceptacji pojawi się w katalogu.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="outline" size="xl" onClick={() => { setCategory("Wszystkie"); setQuery(""); }}>
              Wyczyść filtry
            </Button>
            <Link href="/talenty/dodaj" className={cn(buttonVariants({ size: "xl" }))}>
              Dodaj talent
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
