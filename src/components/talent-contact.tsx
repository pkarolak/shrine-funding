"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";

import { Cta } from "@/components/cta";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Talent } from "@/lib/data";

export function TalentContact({ talent }: { talent: Talent }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || contact.trim().length < 5) {
      setError("Podaj imię oraz telefon lub e-mail, aby autor mógł odpowiedzieć.");
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setSent(false);
      }}
    >
      <DialogTrigger render={<Button size="xl" className="w-full" />}>
        Chcę skorzystać
      </DialogTrigger>
      <DialogContent className="bg-card sm:max-w-md">
        {sent ? (
          <div className="space-y-4 py-2">
            <span className="flex size-11 items-center justify-center rounded-full bg-harbour text-white"><CheckIcon className="size-5" /></span>
            <DialogTitle className="font-display text-[1.75rem] font-normal text-ink">Wiadomość przekazana</DialogTitle>
            <DialogDescription className="text-base">
              {talent.author} otrzyma Twoją wiadomość e-mailem i skontaktuje się, żeby ustalić termin. Po wykonaniu
              usługi wpłać datek z kodem <strong>{talent.code}</strong> w tytule.
            </DialogDescription>
            <p className="text-sm text-muted-ink">(W wersji pokazowej nic nie zostało wysłane.)</p>
            <Cta href={`/wplac?kod=${talent.code}&kwota=${talent.suggested}`} className="w-full">
              Zobacz dane do wpłaty
            </Cta>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <DialogHeader>
              <DialogTitle className="font-display text-[1.75rem] font-normal text-ink">Napisz do autora</DialogTitle>
              <DialogDescription className="text-base">
                Twoje dane trafią tylko do autora talentu „{talent.title}”.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Label htmlFor="c-name">Imię</Label>
              <Input id="c-name" value={name} onChange={(e) => setName(e.target.value)} className="h-11 text-base" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-contact">Telefon lub e-mail</Label>
              <Input id="c-contact" value={contact} onChange={(e) => setContact(e.target.value)} className="h-11 text-base" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-msg">Wiadomość</Label>
              <Textarea
                id="c-msg"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Dzień dobry, chętnie skorzystam w najbliższą sobotę…"
                className="min-h-24 text-base"
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" size="xl" className="w-full">
              Wyślij wiadomość
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
