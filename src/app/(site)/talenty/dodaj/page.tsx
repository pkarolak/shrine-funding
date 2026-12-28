import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { TalentForm } from "@/components/talent-form";

export const metadata: Metadata = {
  title: "Zgłoś swój talent",
  description: "Zaoferuj sąsiadom to, co umiesz, w zamian za datek na kapliczkę Matki Bożej Gietrzwałdzkiej na Morasku.",
};

export default function AddTalentPage() {
  return (
    <>
      <PageIntro
        eyebrow="Giełda talentów"
        title={
          <>
            Zgłoś <span className="script script-inline text-clay">swój talent</span>
          </>
        }
        lead="Opisz, co umiesz i jaki datek na kapliczkę proponujesz w zamian. Moderator sprawdzi zgłoszenie i opublikuje je w giełdzie."
      />
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <TalentForm />
          </div>
        </div>
      </section>
    </>
  );
}
