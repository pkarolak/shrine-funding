import type { Metadata } from "next";

import { AddTalentFlow } from "@/components/add-talent-flow";

export const metadata: Metadata = {
  title: "Dodaj talent",
};

export default function AddTalentPage() {
  return (
    <>
      <section className="stained-glass py-14 text-ivory">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Dodaj talent</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Czym możesz się podzielić?</h1>
          <p className="mt-4 text-lg text-sky/90">
            Opisz usługę i zaproponuj cegiełkę. Po akceptacji przez administratora talent pojawi się w katalogu.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <AddTalentFlow />
      </section>
    </>
  );
}
