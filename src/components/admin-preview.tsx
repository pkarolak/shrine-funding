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

const income = [
  { label: "Przelewy na konto parafii", amount: 6_300 },
  { label: "Zrzutka internetowa", amount: 4_850 },
  { label: "Talenty", amount: 4_290 },
  { label: "Taca (niedziele 8.11 i 6.12)", amount: 3_200 },
];

export function AdminPreview() {
  const { talents: mine } = useDemo();
  const [seedStatus, setSeedStatus] = useState<Record<string, SubmittedTalent["status"]>>({});

  const queue = [
    ...seededQueue.map((t) => ({ ...t, status: seedStatus[t.code] ?? t.status, seeded: true })),
    ...mine.map((t) => ({ ...t, seeded: false })),
  ];
  const waiting = queue.filter((t) => t.status === "do moderacji").length;

  const setStatus = (code: string, seeded: boolean, status: SubmittedTalent["status"]) => {
    if (seeded) setSeedStatus((s) => ({ ...s, [code]: status }));
    else updateDemo((s) => ({ ...s, talents: s.talents.map((t) => (t.code === code ? { ...t, status } : t)) }));
    toast.success(status === "opublikowany" ? `${code} opublikowany w katalogu` : `${code} odrzucony, autor dostanie e-mail`);
  };

  const stats = [
    { label: "Zebrano", value: formatPLN(campaign.raised) },
    { label: "Darczyńcy", value: String(campaign.donors) },
    { label: "Talenty w katalogu", value: String(talents.length) },
    { label: "Do moderacji", value: String(waiting) },
  ];

  return (
    <div className="space-y-10">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card p-5">
            <dt className="text-sm text-muted-ink">{s.label}</dt>
            <dd className="mt-1 font-medium text-[2rem] leading-none text-ink tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <Tabs defaultValue="talenty">
        <TabsList className="grid w-full grid-cols-3 rounded-none bg-sand p-1 group-data-horizontal/tabs:h-auto sm:w-fit">
          <TabsTrigger value="talenty" className="h-11 rounded-none px-5">Moderacja ({waiting})</TabsTrigger>
          <TabsTrigger value="newsletter" className="h-11 rounded-none px-5">Newsletter</TabsTrigger>
          <TabsTrigger value="zbiorka" className="h-11 rounded-none px-5">Zbiórka</TabsTrigger>
        </TabsList>

        <TabsContent value="talenty" className="mt-5">
          <ul className="divide-y divide-line rounded-sm border border-line bg-card">
            {queue.map((t) => (
              <li key={t.code} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-ink">
                    <span className="text-sm text-muted-ink tabular-nums">{t.code}</span> {t.title}
                  </p>
                  <p className="text-sm text-muted-ink">
                    {t.author} · {t.category} · {formatPLN(t.suggested)}
                  </p>
                </div>
                {t.status === "do moderacji" ? (
                  <div className="flex gap-2">
                    <Button size="xl" className="h-11" onClick={() => setStatus(t.code, t.seeded, "opublikowany")}>
                      <CheckIcon /> Akceptuj
                    </Button>
                    <Button size="xl" variant="outline" className="h-11" onClick={() => setStatus(t.code, t.seeded, "odrzucony")}>
                      <XIcon /> Odrzuć
                    </Button>
                  </div>
                ) : (
                  <Badge
                    variant="outline"
                    className={t.status === "opublikowany" ? "border-clay text-clay" : "border-destructive text-destructive"}
                  >
                    {t.status}
                  </Badge>
                )}
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent value="newsletter" className="mt-5 space-y-5">
          <div className="max-w-2xl overflow-hidden rounded-sm border border-line bg-card">
            <div className="border-b border-line bg-sand/60 px-6 py-4 text-sm">
              <p>
                <span className="text-muted-ink">Temat:</span> Grudzień przy kapliczce: {Math.round((campaign.raised / campaign.goal) * 100)}% celu i dziewięć talentów
              </p>
              <p>
                <span className="text-muted-ink">Do:</span> 236 subskrybentów
              </p>
            </div>
            <div className="space-y-4 p-6">
              <p>Szczęść Boże!</p>
              <p>W tym miesiącu zebraliśmy kolejne środki na kapliczkę Matki Bożej Gietrzwałdzkiej. Oto, jak nam idzie:</p>
              <CampaignProgress compact />
              <p className="pt-2 font-medium text-ink">Ostatnio na stronie</p>
              <ul className="list-disc pl-6">
                {posts.slice(0, 2).map((p) => (
                  <li key={p.slug}>{p.title}</li>
                ))}
              </ul>
              <p>
                Do celu brakuje jeszcze {formatPLN(campaign.goal - campaign.raised)}. Jeśli możesz, wpłać datek albo zaproś do
                akcji znajomych.
              </p>
              <span className="inline-block rounded-none bg-clay px-5 py-3 text-sm text-white">Wesprzyj kapliczkę</span>
            </div>
          </div>
          <Button size="xl" onClick={() => toast.success("Wysłano do 236 osób (symulacja)")}>
            <MailIcon /> Wyślij newsletter
          </Button>
        </TabsContent>

        <TabsContent value="zbiorka" className="mt-5 max-w-2xl rounded-sm border border-line bg-card p-6">
          <p className="text-muted-ink">
            Tu administrator dopisze wpływy spoza strony (taca, zrzutka, gotówka), zmieni cel, numer konta i link do
            zrzutki. W wersji docelowej pasek postępu na stronie aktualizuje się sam.
          </p>
          <dl className="mt-5">
            {income.map((r) => (
              <div key={r.label} className="flex justify-between gap-4 border-t border-line py-3 text-[0.9375rem]">
                <dt>{r.label}</dt>
                <dd className="tabular-nums">{formatPLN(r.amount)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-t border-line-strong py-3 font-medium">
              <dt>Razem</dt>
              <dd className="tabular-nums">{formatPLN(income.reduce((s, r) => s + r.amount, 0))}</dd>
            </div>
          </dl>
        </TabsContent>
      </Tabs>

      <Button
        variant="ghost"
        size="xl"
        onClick={() => {
          resetDemo();
          setSeedStatus({});
          toast("Przywrócono dane pokazowe");
        }}
      >
        <RotateCcwIcon /> Wyczyść dane pokazowe
      </Button>
    </div>
  );
}
