import type { Metadata } from "next";

import { Cta } from "@/components/cta";
import { PageIntro } from "@/components/page-intro";
import { TalentsCatalog } from "@/components/talents-catalog";
import { getTalents } from "@/lib/content";
import { formatPLN } from "@/lib/data";

export const metadata: Metadata = {
  title: "Giełda talentów",
  description: "Usługi parafian w zamian za datek na kapliczkę Matki Bożej Gietrzwałdzkiej.",
};

const steps = [
  { title: "Wybierz talent", text: "Koszenie trawnika, korepetycje, ciasto na niedzielę. Każdy talent ma sugerowany datek." },
  { title: "Umów się z autorem", text: "Kliknij „Chcę skorzystać” i zostaw kontakt. Autor odezwie się, żeby ustalić termin." },
  { title: "Wpłać datek", text: "Po wykonanej usłudze wpłać datek na kapliczkę. W tytule wpisz kod talentu." },
];

export default async function TalentsPage() {
  const talents = await getTalents();
  const raised = talents.reduce((s, t) => s + t.raised, 0);

  return (
    <>
      <PageIntro
        eyebrow="Giełda talentów"
        title={
          <>
            Talenty parafian, <span className="script script-inline text-clay">które budują kapliczkę</span>
          </>
        }
        lead="Zamów u sąsiada koszenie trawnika, korepetycje albo ciasto na niedzielę i zapłać za nie datkiem na kapliczkę. To pełnoprawne wsparcie zbiórki, tak samo ważne jak przelew."
      >
        {raised > 0 && (
          <p className="mt-8 border-t border-line pt-6 text-lg text-ink">
            Dzięki talentom zebraliśmy już <strong className="font-semibold tabular-nums">{formatPLN(raised)}</strong>.
          </p>
        )}
      </PageIntro>

      <section className="border-b border-line/70">
        <ol className="container-page grid gap-px py-10 sm:grid-cols-3 sm:gap-8 lg:py-12">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 py-3 sm:py-0">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-royal text-[0.875rem] font-semibold text-paper tabular-nums">
                {i + 1}
              </span>
              <div>
                <p className="font-heading text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-page">
          {talents.length > 0 ? (
            <TalentsCatalog talents={talents} />
          ) : (
            <div className="flex flex-col items-center rounded-3xl bg-card px-6 py-16 text-center ring-1 ring-line/70">
              <h2 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-ink">Giełda czeka na pierwszy talent</h2>
              <p className="mt-3 max-w-md text-ink-soft">
                Umiesz coś, co przyda się sąsiadom? Wypełnij krótki formularz, a po sprawdzeniu Twoja oferta pojawi się tutaj.
              </p>
              <Cta href="/talenty/dodaj" className="mt-8">
                Zgłoś swój talent
              </Cta>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
