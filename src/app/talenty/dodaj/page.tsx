import type { Metadata } from "next";

import { AddTalentFlow } from "@/components/add-talent-flow";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Dodaj talent",
};

export default function AddTalentPage() {
  return (
    <>
      <PageIntro
        eyebrow="Dodaj talent"
        title={
          <>
            Czym możesz <span className="script text-[1.4em] leading-none text-clay">się podzielić?</span>
          </>
        }
        lead="Opisz usługę i zaproponuj datek. Po akceptacji przez administratora talent pojawi się w katalogu."
      />
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <AddTalentFlow />
          </div>
        </div>
      </section>
    </>
  );
}
