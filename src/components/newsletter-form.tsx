"use client";

import { useState } from "react";
import { CheckCircle2Icon, MailIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Podaj poprawny adres e-mail.");
      return;
    }
    if (!consent) {
      setError("Zaznacz zgodę, abyśmy mogli wysyłać wiadomości.");
      return;
    }
    setError(null);
    setDone(true);
  };

  const light = tone === "light";

  if (done) {
    return (
      <div
        role="status"
        className={cn(
          "flex items-start gap-3 rounded-lg border p-4",
          light ? "border-gold-light/40 bg-ivory/5 text-ivory" : "border-gold/40 bg-ivory text-ink",
        )}
      >
        <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-gold" />
        <p>
          Dziękujemy! Na adres <strong>{email}</strong> wysłaliśmy link potwierdzający zapis.
          <span className={cn("mt-1 block text-sm", light ? "text-sky/70" : "text-muted-foreground")}>
            (W wersji pokazowej wiadomość nie jest wysyłana.)
          </span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`nl-${tone}`} className="sr-only">
          Adres e-mail
        </label>
        <div className="relative flex-1">
          <MailIcon className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-gold" />
          <Input
            id={`nl-${tone}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="twoj@email.pl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!error}
            className={cn(
              "h-12 pl-10 text-base",
              light ? "border-gold-light/40 bg-ivory/10 text-ivory placeholder:text-sky/50" : "bg-ivory",
            )}
          />
        </div>
        <Button type="submit" variant="gold" size="xl" className="font-display uppercase">
          Zapisz się
        </Button>
      </div>
      <label className={cn("flex items-start gap-3 text-sm", light ? "text-sky/85" : "text-muted-foreground")}>
        <Checkbox
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          className={cn("mt-0.5", light && "border-gold-light/60")}
        />
        <span>
          Chcę otrzymywać informacje o postępach budowy i prośby o wsparcie. Mogę wypisać się w każdej chwili.
        </span>
      </label>
      {error && (
        <p role="alert" className={cn("text-sm", light ? "text-gold-light" : "text-brick")}>
          {error}
        </p>
      )}
    </form>
  );
}
