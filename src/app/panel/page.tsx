import type { Metadata } from "next";

import { AdminPreview } from "@/components/admin-preview";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Panel administratora (podgląd)",
  robots: { index: false },
};

export default function PanelPage() {
  return (
    <>
      <PageIntro
        eyebrow="Podgląd"
        title="Panel administratora"
        lead="Tak będzie wyglądała praca zespołu parafialnego: akceptowanie talentów, wysyłka newslettera i rozliczanie zbiórki. W wersji docelowej dostęp będą miały tylko upoważnione osoby."
      />
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <AdminPreview />
        </div>
      </section>
    </>
  );
}
