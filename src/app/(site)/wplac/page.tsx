import type { Metadata } from "next";
import { Suspense } from "react";

import { CampaignProgress } from "@/components/campaign-progress";
import { DonateFlow } from "@/components/donate-flow";
import { PageIntro } from "@/components/page-intro";
import { getTalents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Wpłać datek",
  description: "Wesprzyj przydrożną kapliczkę Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default async function DonatePage() {
  const talents = Object.fromEntries((await getTalents()).map((t) => [t.code, t.title]));
  return (
    <>
      <PageIntro
        eyebrow="Wpłać datek"
        title={
          <>
            Dołóż się do kapliczki <span className="script script-inline text-clay">w minutę</span>
          </>
        }
        lead="Wybierz kwotę i zrób przelew albo zeskanuj kod QR w aplikacji banku. Darowizny na cele kultu religijnego można odliczyć od dochodu."
      />
      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-sm bg-sand" />}>
              <DonateFlow talents={talents} />
            </Suspense>
          </div>
          <aside className="h-fit rounded-sm border border-line bg-card p-6 lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9">
            <CampaignProgress className="mb-6 border-b border-line pb-6" />
            <p className="font-serif text-[1.5rem] leading-snug font-medium text-ink">
              Bóg zapłać! Wszystkich darczyńców polecamy Matce Bożej w comiesięcznej Mszy Świętej.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
