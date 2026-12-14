"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon, LogOutIcon, MailCheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
      <div className="rounded-xl border border-line bg-card p-8 text-center">
        <MailCheckIcon className="mx-auto size-8 text-muted-ink" strokeWidth={1.5} />
        <p className="mt-4 font-display text-[1.75rem] text-ink">Sprawdź skrzynkę</p>
        <p className="mt-2 text-muted-ink">
          Wysłaliśmy link logowania na <strong>{email}</strong>. Bez haseł — wystarczy kliknąć.
        </p>
        <Button
          size="xl"
          className="mt-6"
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
      className="space-y-5 rounded-xl border border-line bg-card p-6 sm:p-8"
    >
      <div>
        <p className="font-display text-[1.75rem] leading-tight text-ink">Zaloguj się, aby dodać talent</p>
        <p className="mt-1 text-muted-ink">
          Logowanie pozwala nam wiedzieć, kto stoi za ofertą, i chroni przed spamem. Twoje dane kontaktowe nie będą
          publiczne.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="l-name" className="text-base">Imię i nazwisko</Label>
        <Input id="l-name" value={name} onChange={(e) => setName(e.target.value)} className="h-12 bg-linen text-base" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="l-mail" className="text-base">E-mail</Label>
        <Input id="l-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="twoj@email.pl" className="h-12 bg-linen text-base" />
      </div>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <Button type="submit" size="xl" className="w-full">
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

  if (!ready) return <div className="h-96 animate-pulse rounded-xl bg-surface" />;
  if (!user) return <LoginCard />;

  const author = (() => {
    const [first, last] = user.name.split(" ");
    return last ? `${first} ${last[0]}.` : first;
  })();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5) return setError("Tytuł powinien mieć co najmniej 5 znaków.");
    if (description.trim().length < 20) return setError("Opisz talent nieco dokładniej (min. 20 znaków).");
    if (!(Number(suggested) > 0)) return setError("Podaj sugerowaną kwotę datku.");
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
      <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-card py-2 pr-2 pl-5 text-sm">
        <span>
          Zalogowano jako <strong>{user.name}</strong> ({user.email})
        </span>
        <Button variant="ghost" size="sm" onClick={() => updateDemo((s) => ({ ...s, user: null }))}>
          <LogOutIcon /> Wyloguj
        </Button>
      </div>

      {submitted && (
        <div role="status" className="flex items-start gap-4 rounded-xl border border-harbour/30 bg-harbour/[0.06] p-5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-harbour text-white"><CheckIcon className="size-4" /></span>
          <div>
            <p className="font-medium text-ink">Dziękujemy! Talent {submitted} czeka na akceptację.</p>
            <p className="text-muted-ink">
              Administrator sprawdzi zgłoszenie i opublikuje je w katalogu. Powiadomimy Cię e-mailem. Możesz to
              sprawdzić w <Link href="/panel" className="text-harbour underline underline-offset-2">panelu administratora (podgląd)</Link>.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={submit} noValidate className="space-y-6 rounded-xl border border-line bg-card p-6 sm:p-8">
        <div className="space-y-2">
          <Label htmlFor="t-title" className="text-base">Co oferujesz?</Label>
          <Input id="t-title" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="np. Korepetycje z języka angielskiego" className="h-12 bg-linen text-base" />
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
                  "h-11 rounded-full border px-5 text-[0.9375rem] transition-colors",
                  category === c ? "border-ink bg-ink text-linen" : "border-line-strong hover:border-ink/50",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="space-y-2">
          <Label htmlFor="t-desc" className="text-base">Opis</Label>
          <Textarea id="t-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Na czym polega usługa, kiedy możesz ją wykonać, czego potrzebujesz od zainteresowanego…" className="min-h-28 bg-linen text-base" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="t-sum" className="text-base">Sugerowany datek (zł)</Label>
            <Input id="t-sum" inputMode="numeric" value={suggested} onChange={(e) => setSuggested(e.target.value.replace(/\D/g, "").slice(0, 5))} className="h-12 bg-linen text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="t-unit" className="text-base">Za co?</Label>
            <Input id="t-unit" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="np. za godzinę" className="h-12 bg-linen text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="t-area" className="text-base">Gdzie?</Label>
            <Input id="t-area" value={area} onChange={(e) => setArea(e.target.value)} className="h-12 bg-linen text-base" />
          </div>
        </div>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <Button type="submit" size="xl" className="w-full">
          Wyślij do moderacji
        </Button>
      </form>

      {mine.length > 0 && (
        <div>
          <h2 className="font-display text-[1.75rem] text-ink">Moje zgłoszenia</h2>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-card">
            {mine.map((t) => (
              <li key={t.code} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <span>
                  <span className="text-sm text-muted-ink tabular-nums">{t.code}</span> {t.title}
                  <span className="ml-2 text-sm text-muted-ink">{formatPLN(t.suggested)}</span>
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    t.status === "opublikowany" && "border-harbour text-harbour",
                    t.status === "do moderacji" && "border-line-strong text-ink",
                    t.status === "odrzucony" && "border-destructive text-destructive",
                  )}
                >
                  {t.status}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link href="/talenty" className="inline-block text-muted-ink hover:text-ink"><span className="link-draw pb-0.5">← Wróć do katalogu</span></Link>
    </div>
  );
}
