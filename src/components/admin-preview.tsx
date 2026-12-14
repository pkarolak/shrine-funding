"use client";

import { useState } from "react";
import { CheckIcon, MailIcon, RotateCcwIcon, XIcon } from "lucide-react";
import { toast } from "sonner";

import { CampaignProgress } from "@/components/campaign-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { campaign, formatPLN, posts, talents } from "@/lib/data";
import { resetDemo, updateDemo, useDemo, type SubmittedTalent } from "@/lib/demo-store";

const seededQueue: SubmittedTalent[] = [
  { code: "TAL-010", title: "Lekcje szycia na maszynie", category: "Rękodzieło", suggested: 50, author: "Irena P.", status: "do moderacji" },
  { code: "TAL-011", title: "Pomoc przy porządkowaniu grobów", category: "Pomoc w domu", suggested: 40, author: "Młodzież KSM", status: "do moderacji" },
];

const seededPending = [
  { id: "CEG-0090", amount: 100, signature: "Rodzina Zielińskich" },
  { id: "CEG-0091", amount: 50, signature: "Anonimowo" },
];

export function AdminPreview() {
  const { talents: mine, bricks: myBricks, confirmedBricks } = useDemo();
  const [seedStatus, setSeedStatus] = useState<Record<string, SubmittedTalent["status"]>>({});
  const [seedConfirmed, setSeedConfirmed] = useState<string[]>([]);

  const queue = [
    ...seededQueue.map((t) => ({ ...t, status: seedStatus[t.code] ?? t.status, seeded: true })),
    ...mine.map((t) => ({ ...t, seeded: false })),
  ];
  const pending = [
    ...seededPending.filter((b) => !seedConfirmed.includes(b.id)).map((b) => ({ ...b, seeded: true })),
    ...myBricks.filter((b) => !confirmedBricks.includes(b.id)).map((b) => ({ ...b, seeded: false })),
  ];
  const waiting = queue.filter((t) => t.status === "do moderacji").length;

  const setStatus = (code: string, seeded: boolean, status: SubmittedTalent["status"]) => {
    if (seeded) setSeedStatus((s) => ({ ...s, [code]: status }));
    else updateDemo((s) => ({ ...s, talents: s.talents.map((t) => (t.code === code ? { ...t, status } : t)) }));
    toast.success(status === "opublikowany" ? `${code} opublikowany w katalogu` : `${code} odrzucony — autor dostanie e-mail`);
  };

  const confirm = (id: string, seeded: boolean) => {
    if (seeded) setSeedConfirmed((s) => [...s, id]);
    else updateDemo((s) => ({ ...s, confirmedBricks: [...s.confirmedBricks, id] }));
    toast.success(`Wpłata za ${id} potwierdzona — cegiełka na stałe w murze`);
  };

  const stats = [
    { label: "Zebrano", value: formatPLN(campaign.raised) },
    { label: "Darczyńcy", value: String(campaign.donors) },
    { label: "Talenty w katalogu", value: String(talents.length) },
    { label: "Do moderacji", value: String(waiting) },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-gold/30 bg-card p-4">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="font-display text-2xl text-lapis-deep">{s.value}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="talenty">
        <TabsList className="grid h-auto w-full grid-cols-2 bg-secondary p-1 sm:grid-cols-4">
          <TabsTrigger value="talenty" className="h-10">Moderacja ({waiting})</TabsTrigger>
          <TabsTrigger value="wplaty" className="h-10">Wpłaty ({pending.length})</TabsTrigger>
          <TabsTrigger value="newsletter" className="h-10">Newsletter</TabsTrigger>
          <TabsTrigger value="zbiorka" className="h-10">Zbiórka</TabsTrigger>
        </TabsList>

        <TabsContent value="talenty" className="mt-4">
          <ul className="divide-y divide-gold/20 rounded-lg border border-gold/30 bg-card">
            {queue.map((t) => (
              <li key={t.code} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-lapis-deep">
                    <span className="text-sm text-muted-foreground">{t.code}</span> {t.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t.author} · {t.category} · {formatPLN(t.suggested)}
                  </p>
                </div>
                {t.status === "do moderacji" ? (
                  <div className="flex gap-2">
                    <Button size="lg" onClick={() => setStatus(t.code, t.seeded, "opublikowany")}>
                      <CheckIcon /> Akceptuj
                    </Button>
                    <Button size="lg" variant="outline" onClick={() => setStatus(t.code, t.seeded, "odrzucony")}>
                      <XIcon /> Odrzuć
                    </Button>
                  </div>
                ) : (
                  <Badge variant="outline" className={t.status === "opublikowany" ? "border-lapis text-lapis" : "border-brick text-brick"}>
                    {t.status}
                  </Badge>
                )}
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent value="wplaty" className="mt-4">
          {pending.length ? (
            <ul className="divide-y divide-gold/20 rounded-lg border border-gold/30 bg-card">
              {pending.map((b) => (
                <li key={b.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-lapis-deep">{b.id} · {formatPLN(b.amount)}</p>
                    <p className="text-sm text-muted-foreground">{b.signature} · szukaj „{b.id}” w wyciągu bankowym</p>
                  </div>
                  <Button size="lg" onClick={() => confirm(b.id, b.seeded)}>
                    <CheckIcon /> Potwierdź wpłatę
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-lg border border-dashed border-gold/50 bg-ivory p-8 text-center text-muted-foreground">
              Wszystkie cegiełki są rozliczone.
            </p>
          )}
        </TabsContent>

        <TabsContent value="newsletter" className="mt-4 space-y-4">
          <div className="overflow-hidden rounded-lg border border-gold/30 bg-card">
            <div className="border-b border-gold/20 bg-secondary/60 px-5 py-3 text-sm">
              <p><span className="text-muted-foreground">Temat:</span> Grudzień na budowie: 29% celu i pierwsze 100 cegiełek</p>
              <p><span className="text-muted-foreground">Do:</span> 236 subskrybentów</p>
            </div>
            <div className="space-y-4 p-5">
              <p>Szczęść Boże!</p>
              <p>W tym miesiącu zebraliśmy kolejne środki na kaplicę Matki Bożej Gietrzwałdzkiej. Oto, jak nam idzie:</p>
              <CampaignProgress />
              <p className="font-display text-lapis-deep">Ostatnio na blogu</p>
              <ul className="list-disc pl-6">
                {posts.slice(0, 2).map((p) => <li key={p.slug}>{p.title}</li>)}
              </ul>
              <p>Do celu brakuje jeszcze {formatPLN(campaign.goal - campaign.raised)}. Jeśli możesz, dołóż cegiełkę albo zaproś do akcji znajomych.</p>
              <span className="inline-block rounded-md bg-gold px-5 py-3 font-display text-sm tracking-wider text-lapis-deep uppercase">Wesprzyj dalej</span>
            </div>
          </div>
          <Button size="xl" onClick={() => toast.success("Wysłano do 236 osób (symulacja)")}>
            <MailIcon /> Wyślij newsletter
          </Button>
        </TabsContent>

        <TabsContent value="zbiorka" className="mt-4 space-y-3 rounded-lg border border-gold/30 bg-card p-5">
          <p className="text-muted-foreground">
            Tu administrator dopisze wpływy spoza strony (taca, zrzutka, gotówka), zmieni cel, numer konta i link do
            zrzutki. W wersji docelowej pasek postępu na stronie aktualizuje się sam.
          </p>
          <ul className="divide-y divide-gold/20 text-sm">
            <li className="flex justify-between py-2"><span>Taca — niedziela 6.12</span><span>{formatPLN(4_820)}</span></li>
            <li className="flex justify-between py-2"><span>Zrzutka — listopad</span><span>{formatPLN(12_350)}</span></li>
            <li className="flex justify-between py-2"><span>Cegiełki (przelewy)</span><span>{formatPLN(38_900)}</span></li>
            <li className="flex justify-between py-2"><span>Talenty</span><span>{formatPLN(8_570)}</span></li>
          </ul>
        </TabsContent>
      </Tabs>

      <Button
        variant="ghost"
        onClick={() => {
          resetDemo();
          setSeedStatus({});
          setSeedConfirmed([]);
          toast("Przywrócono dane pokazowe");
        }}
      >
        <RotateCcwIcon /> Wyczyść dane pokazowe
      </Button>
    </div>
  );
}
