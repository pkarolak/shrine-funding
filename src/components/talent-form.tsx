"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckIcon, ImagePlusIcon, LoaderCircleIcon } from "lucide-react";

import { submitTalent } from "@/app/(site)/talenty/actions";
import { Cta } from "@/components/cta";
import { Consent, Field, FieldError, fieldClass, Honeypot, textareaClass } from "@/components/form-fields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCheckedForm } from "@/components/use-checked-form";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { categoryExamples, parseTalent, repeatLabels, talentCategories, talentConsents } from "@/lib/talent";
import { cn } from "@/lib/utils";

type Photo = { blob: Blob; url: string };

export function TalentForm() {
  const photoRef = useRef<Photo | null>(null);
  const { state, action, pending, errors, message, onSubmit, clear, input } = useCheckedForm(submitTalent, parseTalent, (form) => {
    if (photoRef.current) form.set("photo", photoRef.current.blob, "zdjecie.jpg");
  });
  const [shrinking, setShrinking] = useState(false);
  const [consents, setConsents] = useState({ adult: false, consentData: false, consentPublish: false });
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") done.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={done} role="status" className="flex items-start gap-4 border border-line-gilt bg-card p-6 sm:p-8">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-royal text-paper">
          <CheckIcon className="size-5" />
        </span>
        <div>
          <p className="text-xl text-ink">Dziękujemy! Talent zgłoszony.</p>
          <p className="mt-2 text-ink-soft">Moderator sprawdzi zgłoszenie, a gdy je opublikuje, dostaniesz e-mail z linkiem do swojej oferty.</p>
          <Cta href="/talenty" variant="outline" className="mt-6">
            Wróć do giełdy
          </Cta>
        </div>
      </div>
    );
  }

  const consent = (key: keyof typeof consents) => ({
    name: key,
    checked: consents[key],
    error: errors[key],
    onChange: (value: boolean) => {
      setConsents((c) => ({ ...c, [key]: value }));
      clear(key);
    },
  });

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-10 border border-line bg-card p-6 sm:p-10">
      <Honeypot />

      <fieldset className="space-y-5">
        <legend className="eyebrow">Twój talent</legend>
        <Field id="title" label="Co oferujesz?" error={errors.title}>
          <Input {...input("title")} required maxLength={80} placeholder="np. Korepetycje z angielskiego" className={fieldClass} />
        </Field>
        <Field id="category" label="Kategoria" error={errors.category}>
          <CategorySelect {...input("category")} />
          <p className="text-sm text-muted-ink">Nic nie pasuje? Wybierz „Inne”, a moderator dobierze kategorię.</p>
        </Field>
        <Field id="description" label="Opis" error={errors.description}>
          <Textarea {...input("description")} required maxLength={1500} rows={6} placeholder="Na czym polega pomoc, kiedy masz czas, co trzeba przygotować" className={textareaClass} />
          <p className="text-sm text-muted-ink">Opis zobaczą wszyscy, więc nie wpisuj telefonu ani adresu. Chętni napiszą przez formularz.</p>
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="suggested" label="Sugerowany datek (zł)" error={errors.suggested}>
            <Input {...input("suggested")} inputMode="numeric" required maxLength={10} placeholder="np. 80" className={fieldClass} />
          </Field>
          <Field id="unit" label="Za co?" error={errors.unit}>
            <Input {...input("unit")} required maxLength={40} placeholder="np. za godzinę" className={fieldClass} />
          </Field>
        </div>
        <Field id="area" label="Gdzie?" error={errors.area}>
          <Input {...input("area")} required maxLength={60} placeholder="np. Morasko i okolice albo online" className={fieldClass} />
        </Field>
        <div role="radiogroup" aria-labelledby="repeat-label" aria-describedby={errors.repeat ? "repeat-error" : undefined} className="space-y-2">
          <p id="repeat-label" className="text-base font-medium">
            Jak często możesz pomóc?
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(repeatLabels).map(([value, label], i) => (
              <label
                key={value}
                className="inline-flex h-12 cursor-pointer items-center border border-line-strong bg-paper px-5 transition-colors hover:border-royal/50 has-checked:border-royal has-checked:bg-royal has-checked:text-paper has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input type="radio" name="repeat" value={value} data-field={i === 0 ? "repeat" : undefined} onChange={() => clear("repeat")} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
          {errors.repeat && <FieldError id="repeat-error">{errors.repeat}</FieldError>}
        </div>
        <PhotoField photoRef={photoRef} busy={shrinking} setBusy={setShrinking} error={errors.photo} onChange={() => clear("photo")} />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="eyebrow">Twoje dane</legend>
        <p className="text-ink-soft">Na stronie pokażemy tylko imię i pierwszą literę nazwiska. E-mail i telefon widzą koordynatorzy w parafii. Gdy odpiszesz na zapytanie, chętna osoba zobaczy Twój e-mail.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="firstName" label="Imię" error={errors.firstName}>
            <Input {...input("firstName")} autoComplete="given-name" required maxLength={60} className={fieldClass} />
          </Field>
          <Field id="lastName" label="Nazwisko" error={errors.lastName}>
            <Input {...input("lastName")} autoComplete="family-name" required maxLength={80} className={fieldClass} />
          </Field>
          <Field id="email" label="E-mail" error={errors.email}>
            <Input {...input("email")} type="email" inputMode="email" autoComplete="email" required maxLength={120} placeholder="np. jan.kowalski@gmail.com" className={fieldClass} />
          </Field>
          <Field id="phone" label="Telefon" optional error={errors.phone}>
            <Input {...input("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="np. 600 123 456" className={fieldClass} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="eyebrow">Zgody</legend>
        <Consent {...consent("adult")}>{talentConsents.adult}</Consent>
        <Consent {...consent("consentData")}>{talentConsents.data}</Consent>
        <Consent {...consent("consentPublish")}>{talentConsents.publish}</Consent>
        <p className="text-sm text-muted-ink">
          Administratorem danych jest Parafia pw. Ścięcia św. Jana Chrzciciela w Poznaniu. Zgody możesz w każdej chwili wycofać. Szczegóły znajdziesz w{" "}
          <Link href="/prywatnosc" className="text-clay underline underline-offset-2 hover:text-ink">
            klauzuli informacyjnej
          </Link>
          .
        </p>
      </fieldset>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="xl" disabled={pending || shrinking}>
          {pending && <LoaderCircleIcon aria-hidden="true" className="animate-spin" />}
          {pending ? "Wysyłamy…" : "Zgłoś talent"}
        </Button>
        {message && (
          <p role="alert" className="text-[0.9375rem] text-destructive">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

function CategorySelect({ name, onChange, ...trigger }: { id: string; name: string; onChange: () => void }) {
  return (
    <Select name={name} onValueChange={onChange}>
      <SelectTrigger {...trigger} className={cn(fieldClass, "w-full pr-4 pl-4 data-[size=default]:h-12 [&>svg]:size-5 [&>svg]:text-ink-soft [&>svg]:transition-transform data-popup-open:[&>svg]:rotate-180")}>
        <SelectValue placeholder="Wybierz z listy" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="rounded-none border border-line-strong bg-card p-1.5 ring-0">
        {talentCategories.map((category) => (
          <SelectItem key={category} value={category} className="cursor-pointer rounded-none py-2.5 pr-10 pl-3 text-base">
            <span className="flex min-w-0 flex-col whitespace-normal">
              {category}
              <span className="text-sm text-muted-ink">{categoryExamples[category]}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/* the input has no name: only the shrunk copy is sent */
function PhotoField({ photoRef, busy, setBusy, error, onChange }: { photoRef: React.RefObject<Photo | null>; busy: boolean; setBusy: (busy: boolean) => void; error?: string; onChange: () => void }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [unreadable, setUnreadable] = useState(false);
  const picker = useRef<HTMLInputElement>(null);

  const replace = (next: Photo | null) => {
    if (photoRef.current) URL.revokeObjectURL(photoRef.current.url);
    photoRef.current = next;
    setPreview(next?.url ?? null);
    onChange();
  };

  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    const blob = await shrinkPhoto(file);
    setBusy(false);
    setUnreadable(!blob);
    replace(blob && { blob, url: URL.createObjectURL(blob) });
  };

  const problem = unreadable ? "Nie udało się odczytać zdjęcia. Wybierz plik JPG albo PNG." : error;
  return (
    <Field id="photo" label="Zdjęcie" optional error={problem}>
      <input ref={picker} id="photo" type="file" accept="image/*" data-field="photo" onChange={pick} aria-describedby={problem ? "photo-error" : undefined} className="sr-only" tabIndex={-1} />
      <div className="flex flex-wrap items-center gap-4">
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element -- a local preview, nothing to optimise
          <img src={preview} alt="Podgląd wybranego zdjęcia" className="h-28 w-40 border border-line object-cover" />
        )}
        <Button type="button" variant="outline" size="lg" disabled={busy} onClick={() => picker.current?.click()}>
          {busy ? <LoaderCircleIcon aria-hidden="true" className="animate-spin" /> : <ImagePlusIcon aria-hidden="true" />}
          {preview ? "Zmień zdjęcie" : "Dodaj zdjęcie"}
        </Button>
        {preview && (
          <button type="button" onClick={() => replace(null)} className="text-[0.9375rem] text-clay underline underline-offset-2 hover:text-ink">
            Usuń
          </button>
        )}
      </div>
      <p className="text-sm text-muted-ink">Dodaj zdjęcie, do którego masz prawa. Osoby na nim muszą się zgodzić na publikację.</p>
    </Field>
  );
}
