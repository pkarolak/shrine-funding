import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { TalentsCatalog } from "@/components/talents-catalog";
import { formatPLN, talents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Talenty",
  description: "Usługi parafian w zamian za datek na kapliczkę Matki Bożej Gietrzwałdzkiej.",
};

export default function TalentsPage() {
  const raised = talents.reduce((s, t) => s + t.raised, 0);
  return (
    <>
      <PageIntro
        eyebrow="Giełda talentów"
        title={
          <>
            Podziel się talentem, <span className="script text-[1.4em] leading-none text-clay">a ktoś wpłaci datek</span>
          </>
        }
        lead={
          <>
            Parafianie oferują swój czas i umiejętności. Korzystasz z usługi, a w zamian wpłacasz sugerowany datek na
            kapliczkę. Talenty przyniosły już <strong className="font-medium text-ink">{formatPLN(raised)}</strong>.
          </>
        }
      />
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <TalentsCatalog />
        </div>
      </section>
    </>
  );
}
