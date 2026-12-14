"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { CopyIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { bank, formatPLN } from "@/lib/data";

export function zbpPayload(amount: number, title: string) {
  const account = bank.account.replace(/\s/g, "");
  const grosze = String(Math.round(amount * 100)).padStart(6, "0");
  return `|PL|${account}|${grosze}|${"Parafia Morasko".slice(0, 20)}|${title.slice(0, 32)}|||`;
}

function CopyRow({ label, value, display }: { label: string; value: string; display?: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`Skopiowano: ${label.toLowerCase()}`);
    } catch {
      toast.error("Nie udało się skopiować — zaznacz tekst ręcznie.");
    }
  };
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-3.5 last:border-0">
      <div className="min-w-0">
        <p className="text-[0.8125rem] text-muted-ink">{label}</p>
        <p className="break-words text-ink">{display ?? value}</p>
      </div>
      <Button variant="ghost" size="icon-lg" onClick={copy} aria-label={`Kopiuj ${label.toLowerCase()}`}>
        <CopyIcon />
      </Button>
    </div>
  );
}

export function TransferDetails({ amount, title }: { amount: number; title: string }) {
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(zbpPayload(amount, title), {
      margin: 1,
      width: 320,
      color: { dark: "#1d2530", light: "#f8f7f3" },
    }).then((url) => active && setQr(url));
    return () => {
      active = false;
    };
  }, [amount, title]);

  return (
    <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
      <div>
        <CopyRow label="Odbiorca" value={bank.recipient} />
        <CopyRow label="Numer konta" value={bank.account.replace(/\s/g, "")} display={`PL ${bank.account}`} />
        <CopyRow label="Kwota" value={String(amount)} display={formatPLN(amount)} />
        <CopyRow label="Tytuł przelewu" value={title} />
      </div>
      <div className="flex flex-col items-center justify-start gap-2 rounded-xl border border-line bg-card p-4">
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qr} alt="Kod QR do przelewu" className="size-40" />
        ) : (
          <div className="size-40 animate-pulse rounded bg-surface" />
        )}
        <p className="max-w-40 text-center text-xs text-muted-ink">
          Zeskanuj w aplikacji banku — dane wypełnią się same
        </p>
      </div>
      <p className="text-sm text-muted-ink sm:col-span-2">
        Numer konta w wersji pokazowej jest fikcyjny. Docelowo podamy rachunek parafii przeznaczony na kapliczkę.
      </p>
    </div>
  );
}
