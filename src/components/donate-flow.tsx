"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { SmartphoneIcon } from "lucide-react";

import { Cta } from "@/components/cta";
import { TransferDetails } from "@/components/transfer-details";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { bank, formatPLN, fundraiserUrl, talents } from "@/lib/data";
import { cn } from "@/lib/utils";

const presets = [50, 100, 200, 500];

export function DonateFlow() {
  const params = useSearchParams();
  const initialAmount = Number(params.get("kwota")) || 100;
  const code = params.get("kod");
  const talent = talents.find((t) => t.code === code);
  const [amount, setAmount] = useState<number>(initialAmount);
  const [custom, setCustom] = useState(presets.includes(initialAmount) ? "" : String(initialAmount));
  const title = code ? `Talent ${code} kapliczka MB Gietrz.` : bank.title;

  return (
    <div className="space-y-12">
      {code && (
        <div className="rounded-sm border border-clay/30 bg-clay/[0.06] p-5">
          <p className="font-medium text-ink">Datek za talent {code}</p>
          <p className="mt-1 text-ink-soft">
            {talent ? `„${talent.title}”. ` : ""}Kod w tytule przelewu pozwoli nam przypisać wpłatę do talentu.
          </p>
        </div>
      )}

      <fieldset>
        <legend className="font-medium text-[1.75rem] leading-tight text-ink">
          <span className="script text-[1.4em] leading-none text-clay">1.</span> Wybierz kwotę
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
          <span className="script text-[1.4em] leading-none text-clay">2.</span> Wybierz sposób wpłaty
        </h2>
        <Tabs defaultValue="przelew" className="mt-5">
          <TabsList className="grid w-full grid-cols-3 rounded-none bg-sand p-1 group-data-horizontal/tabs:h-auto">
            <TabsTrigger value="przelew" className="h-11 rounded-none text-[0.9375rem]">
              Przelew / QR
            </TabsTrigger>
            <TabsTrigger value="zrzutka" className="h-11 rounded-none text-[0.9375rem]">
              Zrzutka
            </TabsTrigger>
            <TabsTrigger value="blik" className="h-11 rounded-none text-[0.9375rem]">
              BLIK
            </TabsTrigger>
          </TabsList>
          <TabsContent value="przelew" className="mt-4 rounded-sm border border-line bg-card p-5 sm:p-6">
            <TransferDetails amount={amount} title={title} />
          </TabsContent>
          <TabsContent value="zrzutka" className="mt-4 rounded-sm border border-line bg-card p-6">
            <p className="text-ink-soft">
              Wolisz zapłacić kartą lub szybkim przelewem? Prowadzimy też zbiórkę w serwisie zrzutkowym. Wpłaty stamtąd
              doliczamy do paska postępu.
            </p>
            <Cta href={fundraiserUrl} external className="mt-6">
              Przejdź do zrzutki
            </Cta>
          </TabsContent>
          <TabsContent value="blik" className="mt-4 rounded-sm border border-dashed border-line-strong bg-card p-6">
            <div className="flex items-start gap-4">
              <SmartphoneIcon className="mt-1 size-6 shrink-0 text-muted-ink" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-ink">Płatność BLIK wkrótce</p>
                <p className="mt-1 text-muted-ink">
                  W kolejnym etapie dodamy szybkie płatności BLIK i kartą bezpośrednio na tej stronie. Do tego czasu
                  zapraszamy do przelewu lub zrzutki.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
