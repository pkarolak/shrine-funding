import type { Metadata } from "next";

import { AdminPreview } from "@/components/admin-preview";

export const metadata: Metadata = {
  title: "Panel administratora (podgląd)",
  robots: { index: false },
};

export default function PanelPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="font-display text-xs tracking-[0.3em] text-gold-deep uppercase">Podgląd</p>
      <h1 className="mt-2 text-3xl text-lapis-deep sm:text-4xl">Panel administratora</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Tak będzie wyglądała praca zespołu parafialnego: akceptowanie talentów, potwierdzanie wpłat z wyciągu i
        wysyłka newslettera. W wersji docelowej dostęp będą miały tylko upoważnione osoby.
      </p>
      <div className="mt-8">
        <AdminPreview />
      </div>
    </section>
  );
}
