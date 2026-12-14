import type { Metadata } from "next";
import { Suspense } from "react";

import { CampaignProgress } from "@/components/campaign-progress";
import { DonateFlow } from "@/components/donate-flow";
import { OrnamentDivider } from "@/components/ornaments";

export const metadata: Metadata = {
  title: "Wpłać datek",
  description: "Wesprzyj budowę kaplicy Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default function DonatePage() {
  return (
    <>
      <section className="stained-glass py-14 text-ivory">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Wpłać datek</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Każda złotówka to cegła w murze</h1>
          <p className="mt-4 text-lg text-sky/90">
            Wybierz kwotę i wygodny sposób. Darowizny na cele kultu religijnego mogą podlegać odliczeniu od dochodu.
          </p>
          <CampaignProgress tone="light" className="mx-auto mt-8 max-w-xl text-left" />
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-muted" />}>
          <DonateFlow />
        </Suspense>
        <OrnamentDivider className="mt-14" />
        <p className="mt-6 text-center font-quote text-xl text-ink/75 italic">
          Bóg zapłać! Wszystkich darczyńców polecamy Matce Bożej w comiesięcznej Mszy Świętej.
        </p>
      </section>
    </>
  );
}
