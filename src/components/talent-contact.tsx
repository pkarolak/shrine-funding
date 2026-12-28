"use client";

import { useState } from "react";
import { CheckIcon, LoaderCircleIcon } from "lucide-react";

import { submitInquiry } from "@/app/(site)/talenty/actions";
import { Cta } from "@/components/cta";
import { Consent, Field, Honeypot, textareaClass, fieldClass } from "@/components/form-fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCheckedForm } from "@/components/use-checked-form";
import { parseInquiry, talentConsents, type Talent } from "@/lib/talent";

type Props = { talent: Pick<Talent, "code" | "title" | "author" | "suggested"> };

export function TalentContact({ talent }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="xl" className="w-full" />}>Chcę skorzystać</DialogTrigger>
      <DialogContent className="max-h-[92svh] overflow-y-auto bg-card sm:max-w-lg">
        <InquiryForm talent={talent} />
      </DialogContent>
    </Dialog>
  );
}

function InquiryForm({ talent }: Props) {
  const { state, action, pending, errors, message, onSubmit, clear, input } = useCheckedForm(submitInquiry.bind(null, talent.code), parseInquiry);
  const [agreed, setAgreed] = useState(false);

  if (state.status === "success") {
    return (
      <div role="status" className="space-y-4 py-2">
        <span className="flex size-11 items-center justify-center rounded-full bg-royal text-paper">
          <CheckIcon className="size-5" />
        </span>
        <DialogTitle className="text-[1.75rem] font-medium text-ink">Wiadomość wysłana</DialogTitle>
        <DialogDescription className="text-base">
          {talent.author} odpowie na Twój e-mail, żeby ustalić termin. Po wykonaniu usługi wpłać datek z kodem <strong>{talent.code}</strong> w tytule.
        </DialogDescription>
        <Cta href={`/wplac?kod=${talent.code}&kwota=${talent.suggested}`} className="w-full">
          Zobacz dane do wpłaty
        </Cta>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="space-y-5">
      <Honeypot />
      <DialogHeader>
        <DialogTitle className="text-[1.75rem] font-medium text-ink">Napisz do autora</DialogTitle>
        <DialogDescription className="text-base">
          Wiadomość o talencie „{talent.title}” dostanie {talent.author} i koordynator giełdy w parafii.
        </DialogDescription>
      </DialogHeader>
      <Field id="name" label="Imię" error={errors.name}>
        <Input {...input("name")} autoComplete="given-name" required maxLength={60} className={fieldClass} />
      </Field>
      <Field id="email" label="E-mail" error={errors.email}>
        <Input {...input("email")} type="email" inputMode="email" autoComplete="email" required maxLength={120} className={fieldClass} />
      </Field>
      <Field id="phone" label="Telefon" optional error={errors.phone}>
        <Input {...input("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} className={fieldClass} />
      </Field>
      <Field id="message" label="Wiadomość" error={errors.message}>
        <Textarea {...input("message")} required maxLength={1000} rows={4} placeholder="Czego potrzebujesz i kiedy? Np. w najbliższą sobotę przed południem" className={textareaClass} />
      </Field>
      <Consent
        name="consentShare"
        checked={agreed}
        error={errors.consentShare}
        onChange={(value) => {
          setAgreed(value);
          clear("consentShare");
        }}
      >
        {talentConsents.share}
      </Consent>
      {message && (
        <p role="alert" className="text-[0.9375rem] text-destructive">
          {message}
        </p>
      )}
      <Button type="submit" size="xl" disabled={pending} className="w-full">
        {pending && <LoaderCircleIcon aria-hidden="true" className="animate-spin" />}
        {pending ? "Wysyłamy…" : "Wyślij wiadomość"}
      </Button>
    </form>
  );
}
