"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  BrickWallIcon,
  CheckIcon,
  HandCoinsIcon,
  HandHeartIcon,
  LoaderCircleIcon,
  MailOpenIcon,
  type LucideIcon,
} from "lucide-react";

import { submitSignup } from "@/app/(zapowiedz)/dolacz/actions";
import { CopyRow } from "@/components/transfer-details";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bank } from "@/lib/data";
import { buildTasks, consents, parseSignup, type SignupField, type SignupState } from "@/lib/signup";
import { cn } from "@/lib/utils";

const fieldClass = "h-12 rounded-none bg-paper px-4 text-base md:text-base";

export function JoinForm() {
  const [state, action, pending] = useActionState<SignupState, FormData>(submitSignup, { status: "idle" });
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "", phone: "", talent: "", message: "" });
  const [checks, setChecks] = useState({
    build: false,
    talents: false,
    newsletter: false,
    financial: false,
    consentData: false,
    consentContact: false,
  });
  const [tasks, setTasks] = useState<string[]>([]);
  const [clientErrors, setClientErrors] = useState<Partial<Record<SignupField, string>> | null>(null);
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  const errors = clientErrors ?? (state.status === "error" ? state.fields : undefined) ?? {};

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = parseSignup(form);
    if ("errors" in parsed) {
      setClientErrors(parsed.errors);
      const first = Object.keys(parsed.errors)[0];
      e.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setClientErrors(null);
    form.set("startedAt", String(startedAt.current));
    startTransition(() => action(form));
  };

  const clear = (field: SignupField) =>
    setClientErrors((errs) => {
      if (!errs?.[field]) return errs;
      const rest = { ...errs };
      delete rest[field];
      return Object.keys(rest).length ? rest : null;
    });
  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (key !== "talent" && key !== "message") clear(key);
  };
  const check = (key: keyof typeof checks) => (v: boolean) => {
    setChecks((c) => ({ ...c, [key]: v }));
    clear(key === "consentData" || key === "consentContact" ? key : "help");
  };

  if (state.status === "success") {
    return (
      <div ref={statusRef} role="status" className="flex items-start gap-4 border border-line-gilt bg-card p-6 sm:p-8">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-royal text-paper">
          <CheckIcon className="size-5" />
        </span>
        <div>
          <p className="text-xl text-ink">Dziękujemy{state.firstName ? `, ${state.firstName}` : ""}! Zgłoszenie zapisane.</p>
          <p className="mt-2 text-ink-soft">
            Koordynatorzy odezwą się do Ciebie, gdy zaplanujemy pierwsze prace. Polecamy Cię opiece Matki Bożej
            Gietrzwałdzkiej.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-10 border border-line bg-card p-6 sm:p-10">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Strona internetowa
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="space-y-5">
        <legend className="eyebrow">Twoje dane</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="firstName" label="Imię" error={errors.firstName}>
            <Input id="firstName" name="firstName" data-field="firstName" autoComplete="given-name" required maxLength={60} value={values.firstName} onChange={set("firstName")} aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? "firstName-error" : undefined} className={fieldClass} />
          </Field>
          <Field id="lastName" label="Nazwisko" error={errors.lastName}>
            <Input id="lastName" name="lastName" data-field="lastName" autoComplete="family-name" required maxLength={80} value={values.lastName} onChange={set("lastName")} aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? "lastName-error" : undefined} className={fieldClass} />
          </Field>
          <Field id="email" label="E-mail" error={errors.email}>
            <Input id="email" name="email" data-field="email" type="email" inputMode="email" autoComplete="email" required maxLength={120} placeholder="np. jan.kowalski@gmail.com" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass} />
          </Field>
          <Field id="phone" label="Telefon" optional error={errors.phone}>
            <Input id="phone" name="phone" data-field="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="np. 600 123 456" value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} className={fieldClass} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-4" aria-describedby={errors.help ? "help-error" : undefined}>
        <legend className="eyebrow">Jak chcesz pomóc?</legend>
        <p className="text-ink-soft">Zaznacz jedną lub kilka możliwości.</p>

        <HelpOption
          name="build"
          field
          icon={BrickWallIcon}
          checked={checks.build}
          onChange={check("build")}
          title="Pomogę przy budowie kapliczki"
          description="Kopanie i wylewanie fundamentów, murowanie postumentu z cegły, podłączenie elektryki. Prace zaplanujemy na wiosnę 2027, przed poświęceniem 9 maja."
        >
          <span className="block text-[0.9375rem] font-medium text-ink">W czym możesz pomóc? (opcjonalnie)</span>
          <span className="mt-3 flex flex-wrap gap-2">
            {buildTasks.map((t) => {
              const on = tasks.includes(t.id);
              return (
                <label
                  key={t.id}
                  className={cn(
                    "inline-flex h-11 cursor-pointer items-center gap-2 border px-4 text-[0.9375rem] transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                    on ? "border-royal bg-royal text-paper" : "border-line-strong bg-paper hover:border-royal/50",
                  )}
                >
                  <input
                    type="checkbox"
                    name="buildTask"
                    value={t.id}
                    checked={on}
                    onChange={(e) => setTasks((s) => (e.target.checked ? [...s, t.id] : s.filter((x) => x !== t.id)))}
                    className="sr-only"
                  />
                  {on && <CheckIcon aria-hidden="true" className="size-4" />}
                  {t.label}
                </label>
              );
            })}
          </span>
          {tasks.includes("elektryka") && (
            <span className="mt-3 block text-sm text-muted-ink">
              Instalację podłączą osoby z uprawnieniami elektrycznymi. Jeśli je masz, napisz o tym, gdy się odezwiemy.
            </span>
          )}
        </HelpOption>

        <HelpOption
          name="talents"
          icon={HandHeartIcon}
          checked={checks.talents}
          onChange={check("talents")}
          title="Dołączę do giełdy talentów"
          description="Zaoferuj sąsiadom to, co umiesz: koszenie trawnika, korepetycje, ciasto na niedzielę albo drobne naprawy. Kto skorzysta z Twojej pomocy, w zamian wpłaci datek na kapliczkę. Gdy giełda ruszy, odezwiemy się, żeby razem opisać Twoją ofertę."
        >
          <label htmlFor="talent" className="block text-[0.9375rem] font-medium text-ink">
            Jaki talent chcesz zaoferować? (opcjonalnie)
          </label>
          <Input id="talent" name="talent" maxLength={300} placeholder="np. korepetycje z angielskiego, pieczenie ciast" value={values.talent} onChange={set("talent")} className={cn(fieldClass, "mt-2")} />
        </HelpOption>

        <HelpOption
          name="financial"
          icon={HandCoinsIcon}
          checked={checks.financial}
          onChange={check("financial")}
          title="Pomogę finansowo"
          description="Wpłaty można już dokonać na konto parafii z dopiskiem „Na Kapliczkę Matki Bożej”."
        >
          <CopyRow label="Numer konta parafii" value={bank.account.replace(/\s/g, "")} display={bank.account} />
          <CopyRow label="Tytuł przelewu" value={bank.title} />
        </HelpOption>

        <HelpOption
          name="newsletter"
          icon={MailOpenIcon}
          checked={checks.newsletter}
          onChange={check("newsletter")}
          title="Chcę dostawać wieści o postępach"
          description="E-mail z podsumowaniem kluczowych prac wyślemy, kiedy będą kluczowe postępy, niekoniecznie raz na miesiąc. Wypiszesz się jednym kliknięciem."
        />

        {errors.help && <FieldError id="help-error">{errors.help}</FieldError>}
      </fieldset>

      <Field id="message" label="Wiadomość" optional>
        <Textarea
          id="message"
          name="message"
          maxLength={2000}
          rows={4}
          placeholder="Np. kiedy możesz pomóc albo o co chcesz zapytać"
          value={values.message}
          onChange={set("message")}
          className="min-h-28 rounded-none bg-paper px-4 py-3 text-base md:text-base"
        />
      </Field>

      <fieldset className="space-y-4">
        <legend className="eyebrow">Zgody</legend>
        <Consent name="consentData" checked={checks.consentData} onChange={check("consentData")} error={errors.consentData}>
          {consents.data}
        </Consent>
        <Consent name="consentContact" checked={checks.consentContact} onChange={check("consentContact")} error={errors.consentContact}>
          {consents.contact}
        </Consent>
        <p className="text-sm text-muted-ink">
          Administratorem danych jest Parafia pw. Ścięcia św. Jana Chrzciciela w Poznaniu. Zgody możesz w każdej chwili
          wycofać. Szczegóły znajdziesz w{" "}
          <Link href="/prywatnosc" className="text-clay underline underline-offset-2 hover:text-ink">
            klauzuli informacyjnej
          </Link>
          .
        </p>
      </fieldset>

      <div ref={statusRef} className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="xl" disabled={pending}>
          {pending && <LoaderCircleIcon aria-hidden="true" className="animate-spin" />}
          {pending ? "Zapisujemy…" : "Wyślij zgłoszenie"}
        </Button>
        {(clientErrors || state.status === "error") && (
          <p role="alert" className="text-[0.9375rem] text-destructive">
            {clientErrors ? "Popraw zaznaczone pola." : state.status === "error" && state.message}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-base">
        {label}
        {optional && <span className="font-normal text-muted-ink">(opcjonalnie)</span>}
      </Label>
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-sm text-destructive">
      {children}
    </p>
  );
}

function HelpOption({
  name,
  icon: Icon,
  title,
  description,
  checked,
  onChange,
  field,
  children,
}: {
  name: string;
  icon: LucideIcon;
  title: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  field?: boolean;
  children?: React.ReactNode;
}) {
  const id = useId();
  return (
    <div
      className={cn(
        "relative border bg-paper transition-[border-color,box-shadow] duration-200",
        checked
          ? "border-royal shadow-[inset_0_0_0_1px_var(--color-royal),0_18px_40px_-28px_rgb(10_16_36/0.55)]"
          : "border-line hover:border-line-strong",
      )}
    >
      <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-1 transition-colors", checked ? "bg-gilt" : "bg-transparent")} />
      <label className="relative block cursor-pointer p-5 sm:flex sm:items-start sm:gap-5 sm:p-6">
        <Checkbox
          name={name}
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-desc`}
          data-field={field ? "help" : undefined}
          checked={checked}
          onCheckedChange={(v) => onChange(v === true)}
          className="absolute! top-5 right-5 size-5 sm:top-7 sm:right-6"
        />
        <span
          aria-hidden="true"
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-full border transition-colors duration-200 sm:size-14",
            checked ? "border-royal bg-royal text-gilt" : "border-gilt/50 bg-sand/70 text-clay",
          )}
        >
          <Icon strokeWidth={1.5} className="size-6 sm:size-7" />
        </span>
        <span className="mt-4 block min-w-0 flex-1 sm:mt-0 sm:pr-9">
          <span id={`${id}-title`} className="block pt-0.5 text-lg leading-snug font-medium text-ink">
            {title}
          </span>
          <span id={`${id}-desc`} className="mt-1.5 block text-ink-soft">
            {description}
          </span>
        </span>
      </label>
      {checked && children && <div className="border-t border-line/70 px-5 pt-4 pb-5 sm:pr-6 sm:pl-[6.25rem]">{children}</div>}
    </div>
  );
}

function Consent({ name, checked, onChange, error, children }: { name: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-snug text-ink-soft">
        <Checkbox
          name={name}
          data-field={name}
          checked={checked}
          onCheckedChange={(v) => onChange(v === true)}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-0.5 size-5"
        />
        <span>
          {children} <span className="text-destructive">*</span>
        </span>
      </label>
      {error && (
        <div className="mt-1.5 pl-8">
          <FieldError id={`${name}-error`}>{error}</FieldError>
        </div>
      )}
    </div>
  );
}
