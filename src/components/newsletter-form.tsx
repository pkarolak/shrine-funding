"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function NewsletterForm({ tone = "default" }: { tone?: "default" | "inverse" }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const inverse = tone === "inverse";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Podaj poprawny adres e-mail.");
    if (!consent) return setError("Zaznacz zgodę, abyśmy mogli wysyłać wiadomości.");
    setError(null);
    setDone(true);
  };

  if (done) {
    return (
      <div
        role="status"
        className={cn(
          "flex items-start gap-3 rounded-sm border p-5",
          inverse ? "border-line-inverse text-paper" : "border-line bg-card",
        )}
      >
        <CheckIcon className="mt-1 size-5 shrink-0" />
        <p>
          Dziękujemy! Na adres <strong className="font-medium">{email}</strong> wysłaliśmy link potwierdzający zapis.
          <span className={cn("mt-1 block text-sm", inverse ? "text-paper/60" : "text-muted-ink")}>
            W wersji pokazowej wiadomość nie jest wysyłana.
          </span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`nl-${tone}`} className="sr-only">
          Adres e-mail
        </label>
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
            "h-12 flex-1 rounded-none px-5 text-base",
            inverse ? "border-line-inverse bg-transparent text-paper placeholder:text-paper/40" : "bg-card",
          )}
        />
        <Button type="submit" variant={inverse ? "inverse" : "default"} size="xl">
          Zapisz się
        </Button>
      </div>
      <label className={cn("flex items-start gap-3 text-sm", inverse ? "text-paper/70" : "text-muted-ink")}>
        <Checkbox
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          className={cn("mt-0.5", inverse && "border-paper/40")}
        />
        <span>Chcę dostawać wieści o kapliczce i prośby o wsparcie. Mogę wypisać się w każdej chwili.</span>
      </label>
      {error && (
        <p role="alert" className={cn("text-sm", inverse ? "text-[#f0b8ad]" : "text-destructive")}>
          {error}
        </p>
      )}
    </form>
  );
}
