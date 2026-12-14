import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { TalentsCatalog } from "@/components/talents-catalog";
import { formatPLN, talentCategories, talents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Giełda talentów",
  description: "Usługi parafian w zamian za datek na kapliczkę Matki Bożej Gietrzwałdzkiej.",
};

const steps = [
  { title: "Wybierz talent", text: "Koszenie trawnika, korepetycje, ciasto na niedzielę. Każdy talent ma sugerowany datek." },
  { title: "Umów się z autorem", text: "Kliknij „Chcę skorzystać” i zostaw kontakt. Autor odezwie się, żeby ustalić termin." },
  { title: "Wpłać datek", text: "Po wykonanej usłudze wpłać datek na kapliczkę. W tytule wpisz kod talentu." },
];

export default function TalentsPage() {
  const raised = talents.reduce((s, t) => s + t.raised, 0);
  const stats = [
    { value: formatPLN(raised), label: "zebrane dzięki talentom" },
    { value: String(talents.length), label: "talentów w katalogu" },
    { value: String(talentCategories.length), label: "kategorii" },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Giełda talentów"
        title={
          <>
            Talenty parafian, <span className="script text-[1.4em] leading-none text-clay">które budują kapliczkę</span>
          </>
        }
        lead="Zamów u sąsiada koszenie trawnika, korepetycje albo ciasto na niedzielę i zapłać za nie datkiem na kapliczkę. To pełnoprawne wsparcie zbiórki, tak samo ważne jak przelew."
      >
        <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-[0.8125rem] text-muted-ink">{s.label}</dt>
              <dd className="font-heading text-[1.75rem] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums sm:text-[2.25rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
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
          <TalentsCatalog />
        </div>
      </section>
    </>
  );
}
