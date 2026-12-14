"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLinkIcon, SmartphoneIcon } from "lucide-react";

import { TransferDetails } from "@/components/transfer-details";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { bank, formatPLN, fundraiserUrl } from "@/lib/data";
import { cn } from "@/lib/utils";

const presets = [50, 100, 200, 500];

export function DonateFlow() {
  const params = useSearchParams();
  const initialAmount = Number(params.get("kwota")) || 100;
  const code = params.get("kod");
  const [amount, setAmount] = useState<number>(initialAmount);
  const [custom, setCustom] = useState(presets.includes(initialAmount) ? "" : String(initialAmount));
  const title = code ? `Cegiełka ${code} — kaplica MB Gietrzwałdzkiej` : bank.title;

  return (
    <div className="space-y-8">
      {code && (
        <div className="rounded-lg border border-gold/50 bg-gold/10 p-4">
          <p className="font-display text-sm tracking-wider text-gold-deep uppercase">Wpłata za {code}</p>
          <p className="mt-1 text-ink/85">
            Kod w tytule przelewu pozwoli nam przypisać wpłatę do Twojej cegiełki lub talentu.
          </p>
        </div>
      )}

      <fieldset>
        <legend className="font-display text-lg text-lapis-deep">1. Wybierz kwotę</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setAmount(p);
                setCustom("");
              }}
              aria-pressed={amount === p && !custom}
              className={cn(
                "h-16 rounded-lg border font-display text-xl transition-all",
                amount === p && !custom
                  ? "border-gold bg-lapis text-gold-light shadow-[0_8px_20px_-10px_rgb(15_30_61/0.8)]"
                  : "border-gold/40 bg-ivory text-lapis-deep hover:border-gold",
              )}
            >
              {formatPLN(p)}
            </button>
          ))}
        </div>
        <div className="mt-4 max-w-xs">
          <Label htmlFor="custom-amount" className="text-base">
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
            className="mt-2 h-12 bg-ivory text-lg"
          />
        </div>
      </fieldset>

      <div>
        <h2 className="font-display text-lg text-lapis-deep">2. Wybierz sposób wpłaty</h2>
        <Tabs defaultValue="przelew" className="mt-4">
          <TabsList className="grid h-auto w-full grid-cols-3 bg-secondary p-1">
            <TabsTrigger value="przelew" className="h-11 text-base">
              Przelew / QR
            </TabsTrigger>
            <TabsTrigger value="zrzutka" className="h-11 text-base">
              Zrzutka
            </TabsTrigger>
            <TabsTrigger value="blik" className="h-11 text-base">
              BLIK
            </TabsTrigger>
          </TabsList>
          <TabsContent value="przelew" className="mt-4 rounded-lg border border-gold/30 bg-card p-5">
            <TransferDetails amount={amount} title={title} />
          </TabsContent>
          <TabsContent value="zrzutka" className="mt-4 rounded-lg border border-gold/30 bg-card p-5">
            <p className="text-ink/85">
              Wolisz zapłacić kartą lub szybkim przelewem? Prowadzimy też zbiórkę w serwisie zrzutkowym. Wpłaty
              stamtąd doliczamy do paska postępu.
            </p>
            <a
              href={fundraiserUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "gold", size: "xl" }), "mt-5 font-display uppercase")}
            >
              Przejdź do zrzutki <ExternalLinkIcon />
            </a>
          </TabsContent>
          <TabsContent value="blik" className="mt-4 rounded-lg border border-dashed border-gold/50 bg-card p-5">
            <div className="flex items-start gap-4">
              <SmartphoneIcon className="mt-1 size-8 shrink-0 text-gold-deep" />
              <div>
                <p className="font-display text-lapis-deep">Płatność BLIK — wkrótce</p>
                <p className="mt-1 text-muted-foreground">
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
