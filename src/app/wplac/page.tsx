import type { Metadata } from "next";
import { Suspense } from "react";

import { CampaignProgress } from "@/components/campaign-progress";
import { DonateFlow } from "@/components/donate-flow";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Wpłać datek",
  description: "Wesprzyj przydrożną kapliczkę Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default function DonatePage() {
  return (
    <>
      <PageIntro
        eyebrow="Wpłać datek"
        title={
          <>
            Dołóż się do kapliczki <span className="script text-[1.4em] leading-none text-clay">w minutę</span>
          </>
        }
        lead="Wybierz kwotę i wygodny sposób. Darowizny na cele kultu religijnego można odliczyć od dochodu."
      />
      <section className="py-14 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-sm bg-sand" />}>
              <DonateFlow />
            </Suspense>
          </div>
          <aside className="h-fit rounded-sm border border-line bg-card p-6 lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9">
            <CampaignProgress />
            <p className="mt-6 border-t border-line pt-5 font-serif text-[1.5rem] leading-snug font-medium text-ink italic">
              Bóg zapłać! Wszystkich darczyńców polecamy Matce Bożej w comiesięcznej Mszy Świętej.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
