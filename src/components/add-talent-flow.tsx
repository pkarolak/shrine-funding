"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2Icon, LogOutIcon, MailCheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatPLN, talentCategories, talents, type TalentCategory } from "@/lib/data";
import { updateDemo, useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

function LoginCard() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (sent) {
    return (
      <div className="rounded-lg border border-gold/40 bg-card p-6 text-center">
        <MailCheckIcon className="mx-auto size-10 text-gold-deep" />
        <p className="mt-4 font-display text-xl text-lapis-deep">Sprawdź skrzynkę</p>
        <p className="mt-2 text-muted-foreground">
          Wysłaliśmy link logowania na <strong>{email}</strong>. Bez haseł — wystarczy kliknąć.
        </p>
        <Button
          size="xl"
          variant="gold"
          className="mt-6 font-display uppercase"
          onClick={() => updateDemo((s) => ({ ...s, user: { email, name: name.trim() } }))}
        >
          Kliknij link z maila (symulacja)
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim().length < 2) return setError("Podaj imię — pokażemy je przy talencie z inicjałem nazwiska.");
        if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Podaj poprawny adres e-mail.");
        setError(null);
        setSent(true);
      }}
      className="space-y-4 rounded-lg border border-gold/40 bg-card p-6"
    >
      <div>
        <p className="font-display text-xl text-lapis-deep">Zaloguj się, aby dodać talent</p>
        <p className="mt-1 text-muted-foreground">
          Logowanie pozwala nam wiedzieć, kto stoi za ofertą, i chroni przed spamem. Twoje dane kontaktowe nie będą
          publiczne.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="l-name" className="text-base">Imię i nazwisko</Label>
        <Input id="l-name" value={name} onChange={(e) => setName(e.target.value)} className="h-12 bg-ivory text-base" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="l-mail" className="text-base">E-mail</Label>
        <Input id="l-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="twoj@email.pl" className="h-12 bg-ivory text-base" />
      </div>
      {error && <p role="alert" className="text-brick">{error}</p>}
      <Button type="submit" size="xl" className="w-full font-display uppercase">
        Wyślij link logowania
      </Button>
    </form>
  );
}

export function AddTalentFlow() {
  const { user, talents: mine, ready } = useDemo();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TalentCategory>("Ogród");
  const [description, setDescription] = useState("");
  const [suggested, setSuggested] = useState("50");
  const [unit, setUnit] = useState("");
  const [area, setArea] = useState("Morasko");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<string | null>(null);

  if (!ready) return <div className="h-96 animate-pulse rounded-lg bg-muted" />;
  if (!user) return <LoginCard />;

  const author = (() => {
    const [first, last] = user.name.split(" ");
    return last ? `${first} ${last[0]}.` : first;
  })();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5) return setError("Tytuł powinien mieć co najmniej 5 znaków.");
    if (description.trim().length < 20) return setError("Opisz talent nieco dokładniej (min. 20 znaków).");
    if (!(Number(suggested) > 0)) return setError("Podaj sugerowaną kwotę cegiełki.");
    setError(null);
    const code = `TAL-${String(talents.length + mine.length + 1).padStart(3, "0")}`;
    updateDemo((s) => ({
      ...s,
      talents: [
        ...s.talents,
        { code, title: title.trim(), category, suggested: Number(suggested), author, status: "do moderacji" },
      ],
    }));
    setSubmitted(code);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-gold/30 bg-ivory px-4 py-3 text-sm">
        <span>
          Zalogowano jako <strong>{user.name}</strong> ({user.email})
        </span>
        <Button variant="ghost" size="sm" onClick={() => updateDemo((s) => ({ ...s, user: null }))}>
          <LogOutIcon /> Wyloguj
        </Button>
      </div>

      {submitted && (
        <div role="status" className="flex items-start gap-3 rounded-lg border border-gold/50 bg-gold/10 p-5">
          <CheckCircle2Icon className="mt-0.5 size-6 shrink-0 text-gold-deep" />
          <div>
            <p className="font-display text-lg text-lapis-deep">Dziękujemy! Talent {submitted} czeka na akceptację.</p>
            <p className="text-muted-foreground">
              Administrator sprawdzi zgłoszenie i opublikuje je w katalogu. Powiadomimy Cię e-mailem. Możesz to
              sprawdzić w <Link href="/panel" className="text-lapis underline">panelu administratora (podgląd)</Link>.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={submit} noValidate className="space-y-6 rounded-lg border border-gold/40 bg-card p-6">
        <div className="space-y-2">
          <Label htmlFor="t-title" className="text-base">Co oferujesz?</Label>
          <Input id="t-title" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="np. Korepetycje z języka angielskiego" className="h-12 bg-ivory text-base" />
        </div>
        <fieldset>
          <legend className="text-base font-medium">Kategoria</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {talentCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "h-10 rounded-full border px-4 text-[0.95rem]",
                  category === c ? "border-lapis bg-lapis text-ivory" : "border-gold/40 bg-ivory hover:border-gold",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="space-y-2">
          <Label htmlFor="t-desc" className="text-base">Opis</Label>
          <Textarea id="t-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Na czym polega usługa, kiedy możesz ją wykonać, czego potrzebujesz od zainteresowanego…" className="min-h-28 bg-ivory text-base" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="t-sum" className="text-base">Sugerowana cegiełka (zł)</Label>
            <Input id="t-sum" inputMode="numeric" value={suggested} onChange={(e) => setSuggested(e.target.value.replace(/\D/g, "").slice(0, 5))} className="h-12 bg-ivory text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="t-unit" className="text-base">Za co?</Label>
            <Input id="t-unit" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="np. za godzinę" className="h-12 bg-ivory text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="t-area" className="text-base">Gdzie?</Label>
            <Input id="t-area" value={area} onChange={(e) => setArea(e.target.value)} className="h-12 bg-ivory text-base" />
          </div>
        </div>
        {error && <p role="alert" className="text-brick">{error}</p>}
        <Button type="submit" size="xl" className="w-full font-display uppercase">
          Wyślij do moderacji
        </Button>
      </form>

      {mine.length > 0 && (
        <div>
          <h2 className="font-display text-xl text-lapis-deep">Moje zgłoszenia</h2>
          <ul className="mt-3 divide-y divide-gold/20 rounded-lg border border-gold/30 bg-ivory">
            {mine.map((t) => (
              <li key={t.code} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <span>
                  <span className="font-display text-sm text-muted-foreground">{t.code}</span> {t.title}
                  <span className="ml-2 text-sm text-muted-foreground">{formatPLN(t.suggested)}</span>
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    t.status === "opublikowany" && "border-lapis text-lapis",
                    t.status === "do moderacji" && "border-gold text-gold-deep",
                    t.status === "odrzucony" && "border-brick text-brick",
                  )}
                >
                  {t.status}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link href="/talenty" className={cn(buttonVariants({ variant: "link" }), "px-0")}>← Wróć do katalogu</Link>
    </div>
  );
}
