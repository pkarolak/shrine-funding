"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2Icon } from "lucide-react";

import { TransferDetails } from "@/components/transfer-details";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { brickOptions, bricks as seedBricks, formatPLN, type BrickSize } from "@/lib/data";
import { updateDemo, useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export function AddBrickForm() {
  const { bricks: mine } = useDemo();
  const [amount, setAmount] = useState<BrickSize>(50);
  const [signature, setSignature] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [intention, setIntention] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<{ id: string; amount: BrickSize } | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!anonymous && signature.trim().length < 2) {
      setError("Wpisz podpis (np. imię lub „Rodzina Kowalskich”) albo zaznacz „anonimowo”.");
      return;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Adres e-mail wygląda na niepoprawny.");
      return;
    }
    setError(null);
    const id = `CEG-${String(seedBricks.length + mine.length + 1).padStart(4, "0")}`;
    updateDemo((s) => ({
      ...s,
      bricks: [
        ...s.bricks,
        {
          id,
          amount,
          signature: anonymous ? "Anonimowo" : signature.trim(),
          intention: intention.trim() || undefined,
        },
      ],
    }));
    setCreated({ id, amount });
  };

  if (created) {
    return (
      <div className="space-y-5 rounded-lg border border-gold/40 bg-card p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2Icon className="mt-1 size-6 shrink-0 text-gold-deep" />
          <div>
            <p className="font-display text-xl text-lapis-deep">Twoja cegiełka {created.id} jest już na murze!</p>
            <p className="mt-1 text-muted-foreground">
              Miga, dopóki nie zaksięgujemy wpłaty. Użyj poniższych danych — kod w tytule przelewu jest ważny.
            </p>
          </div>
        </div>
        <TransferDetails amount={created.amount} title={`Cegiełka ${created.id} — kaplica MB Gietrzwałdzkiej`} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/wplac?kod=${created.id}&kwota=${created.amount}`}
            className={cn(buttonVariants({ variant: "outline", size: "xl" }), "font-display uppercase")}
          >
            Inne sposoby wpłaty
          </Link>
          <Button
            variant="ghost"
            size="xl"
            onClick={() => {
              setCreated(null);
              setSignature("");
              setIntention("");
            }}
          >
            Dodaj kolejną cegiełkę
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6 rounded-lg border border-gold/40 bg-card p-6">
      <fieldset>
        <legend className="font-display text-lg text-lapis-deep">Wybierz cegiełkę</legend>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {brickOptions.map((o) => (
            <button
              key={o.amount}
              type="button"
              aria-pressed={amount === o.amount}
              onClick={() => setAmount(o.amount)}
              className={cn(
                "rounded-lg border p-3 text-left transition-all",
                amount === o.amount ? "border-gold bg-lapis text-ivory" : "border-gold/40 bg-ivory hover:border-gold",
              )}
            >
              <span className={cn("block font-display text-xl", amount === o.amount ? "text-gold-light" : "text-brick")}>
                {formatPLN(o.amount)}
              </span>
              <span className="block font-display text-sm">{o.name}</span>
              <span className={cn("block text-xs", amount === o.amount ? "text-sky/80" : "text-muted-foreground")}>
                {o.note}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="sig" className="text-base">
          Podpis na cegiełce
        </Label>
        <Input
          id="sig"
          value={signature}
          disabled={anonymous}
          maxLength={60}
          onChange={(e) => setSignature(e.target.value)}
          placeholder="np. Rodzina Kowalskich"
          className="h-12 bg-ivory text-base"
        />
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <Checkbox checked={anonymous} onCheckedChange={(v) => setAnonymous(v === true)} />
          Wolę pozostać anonimowy
        </label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="int" className="text-base">
          Intencja <span className="font-normal text-muted-foreground">(opcjonalnie)</span>
        </Label>
        <Textarea
          id="int"
          value={intention}
          maxLength={140}
          onChange={(e) => setIntention(e.target.value)}
          placeholder="np. O zdrowie dla mamy"
          className="min-h-20 bg-ivory text-base"
        />
        <p className="text-right text-xs text-muted-foreground">{intention.length}/140 · intencje polecamy w modlitwie</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="mail" className="text-base">
          E-mail <span className="font-normal text-muted-foreground">(opcjonalnie, do podziękowania)</span>
        </Label>
        <Input
          id="mail"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="twoj@email.pl"
          className="h-12 bg-ivory text-base"
        />
      </div>

      {error && (
        <p role="alert" className="text-brick">
          {error}
        </p>
      )}

      <Button type="submit" size="xl" className="w-full font-display uppercase">
        Dodaj cegiełkę za {formatPLN(amount)}
      </Button>
    </form>
  );
}
