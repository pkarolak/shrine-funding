import type { Metadata } from "next";

import { TalentsCatalog } from "@/components/talents-catalog";
import { formatPLN, talents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Talenty",
  description: "Usługi parafian w zamian za cegiełkę na budowę kaplicy.",
};

export default function TalentsPage() {
  const raised = talents.reduce((s, t) => s + t.raised, 0);
  return (
    <>
      <section className="stained-glass py-16 text-ivory">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Giełda talentów</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Twój talent może zbudować kaplicę</h1>
          <p className="mt-4 text-lg text-sky/90">
            Parafianie oferują swój czas i umiejętności. Ty korzystasz z usługi, a w zamian wpłacasz sugerowaną
            cegiełkę na budowę. Talenty przyniosły już <strong className="text-gold-light">{formatPLN(raised)}</strong>.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <TalentsCatalog />
      </section>
    </>
  );
}
