"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

import { TransferDetails } from "@/components/transfer-details";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { bank, formatPLN } from "@/lib/data";
import { cn } from "@/lib/utils";

const presets = [50, 100, 200, 500];

/* `talents`: titles by code, for links from the talent exchange */
export function DonateFlow({ talents }: { talents: Record<string, string> }) {
  const params = useSearchParams();
  const initialAmount = Number(params.get("kwota")) || 100;
  const code = params.get("kod");
  const talent = code && Object.hasOwn(talents, code) ? talents[code] : null;
  const [amount, setAmount] = useState<number>(initialAmount);
  const [custom, setCustom] = useState(presets.includes(initialAmount) ? "" : String(initialAmount));
  const title = code ? `Talent ${code} kapliczka MB Gietrz.` : bank.title;

  return (
    <div className="space-y-12">
      {code && (
        <div className="rounded-sm border border-clay/30 bg-clay/[0.06] p-5">
          <p className="font-medium text-ink">Datek za talent {code}</p>
          <p className="mt-1 text-ink-soft">
            {talent ? `„${talent}”. ` : ""}Kod w tytule przelewu pozwoli nam przypisać wpłatę do talentu.
          </p>
        </div>
      )}

      <fieldset>
        <legend className="font-medium text-[1.75rem] leading-tight text-ink">
          <span className="figure text-clay">1.</span> Wybierz kwotę
        </legend>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {presets.map((p) => {
            const on = amount === p && !custom;
            return (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setAmount(p);
                  setCustom("");
                }}
                aria-pressed={on}
                className={cn(
                  "h-16 rounded-sm border text-lg transition-[transform,border-color,background-color] duration-200 active:translate-y-px",
                  on ? "border-royal bg-royal text-paper" : "border-line-strong bg-card text-ink hover:border-ink/50",
                )}
              >
                {formatPLN(p)}
              </button>
            );
          })}
        </div>
        <div className="mt-5 max-w-xs">
          <Label htmlFor="custom-amount" className="text-[0.9375rem] font-normal text-muted-ink">
            Inna kwota (zł)
          </Label>
          <Input
            id="custom-amount"
            inputMode="numeric"
            placeholder="np. 150"
            value={custom}
            onChange={(e) => {
              const v = e.target.value.replace(/[^\d]/g, "").slice(0, 6);
              setCustom(v);
              if (Number(v) > 0) setAmount(Number(v));
            }}
            className="mt-2 h-12 rounded-sm bg-card px-4 text-lg"
          />
        </div>
      </fieldset>

      <div>
        <h2 className="font-medium text-[1.75rem] leading-tight text-ink">
          <span className="figure text-clay">2.</span> Zrób przelew albo zeskanuj kod
        </h2>
        <div className="mt-5 rounded-sm border border-line bg-card p-5 sm:p-6">
          <TransferDetails amount={amount} title={title} />
        </div>
      </div>
    </div>
  );
}
