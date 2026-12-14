"use client";

import { useId, useState } from "react";
import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function NewsletterForm({ tone = "default" }: { tone?: "default" | "inverse" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const inverse = tone === "inverse";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Podaj poprawny adres e-mail.");
    if (!consent) return setError("Zaznacz zgodę, abyśmy mogli wysyłać wieści.");
    setError(null);
    setDone(true);
  };

  if (done) {
    return (
      <div
        role="status"
        className={cn("flex items-start gap-3 border p-5", inverse ? "border-line-inverse text-paper" : "border-line bg-card")}
      >
        <CheckIcon className={cn("mt-1 size-5 shrink-0", inverse ? "text-gilt-light" : "text-clay")} />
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
      <div>
        <label htmlFor={`${id}-email`} className={cn("mb-2 block text-[0.9375rem] font-medium", inverse ? "text-paper" : "text-ink")}>
          Twój adres e-mail
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="np. jan.kowalski@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!error}
            className={cn(
              "h-12 flex-1 rounded-none px-4 text-base",
              inverse ? "border-gilt/50 bg-paper/[0.06] text-paper placeholder:text-paper/45" : "bg-card",
            )}
          />
          <Button type="submit" variant={inverse ? "inverse" : "default"} size="xl">
            Zapisz mnie
          </Button>
        </div>
      </div>
      <label className={cn("flex items-start gap-3 text-[0.9375rem] leading-snug", inverse ? "text-paper/80" : "text-ink-soft")}>
        <Checkbox
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          className={cn("mt-0.5 size-5", inverse && "border-gilt/60")}
        />
        <span>Zgadzam się na wiadomości e-mail o kapliczce. Wypiszę się jednym kliknięciem.</span>
      </label>
      {error && (
        <p role="alert" className={cn("text-sm", inverse ? "text-[#f0b8ad]" : "text-destructive")}>
          {error}
        </p>
      )}
    </form>
  );
}

export function ProgressSignup({ tone = "default", className }: { tone?: "default" | "inverse"; className?: string }) {
  const inverse = tone === "inverse";
  return (
    <div
      id="newsletter"
      className={cn(
        "grid scroll-mt-24 gap-8 border p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-14",
        inverse ? "border-line-inverse bg-royal" : "border-line-gilt bg-card",
        className,
      )}
    >
      <div>
        <p className={cn("eyebrow", inverse && "text-gilt-light!")}>Wieści o postępach · raz w miesiącu</p>
        <h2 className={cn("mt-4 text-[2rem] leading-[1.1] font-medium sm:text-[2.5rem]", inverse ? "text-paper" : "text-ink")}>
          Chcesz wiedzieć, <span className={cn("script text-[1.3em] leading-[0]", inverse ? "text-gilt-light" : "text-clay")}>co dalej?</span>
        </h2>
        <p className={cn("mt-4 max-w-md", inverse ? "text-paper/75" : "text-ink-soft")}>
          Wyślemy Ci krótki list, gdy przy kapliczce coś się wydarzy: ile zebraliśmy, co już zrobione i gdzie przyda się pomoc.
        </p>
      </div>
      <NewsletterForm tone={tone} />
    </div>
  );
}
