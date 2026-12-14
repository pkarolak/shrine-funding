import type { Metadata } from "next";

import { AddBrickForm } from "@/components/add-brick-form";
import { BrickWall } from "@/components/brick-wall";
import { SectionHeading } from "@/components/ornaments";

export const metadata: Metadata = {
  title: "Cegiełki na budowę",
  description: "Kup symboliczną cegiełkę z podpisem lub intencją i zobacz ją na murze kaplicy.",
};

const steps = [
  { n: 1, title: "Wybierz cegiełkę", text: "Od 50 zł za jedną cegłę po 1000 zł za kamień węgielny." },
  { n: 2, title: "Podpisz ją", text: "Imieniem, nazwiskiem rodziny lub anonimowo. Możesz dopisać intencję." },
  { n: 3, title: "Wpłać z kodem", text: "Przelew z kodem cegiełki w tytule. Po zaksięgowaniu cegła przestaje migać." },
];

export default function BricksPage() {
  return (
    <>
      <section className="brick-bg py-16 text-ivory">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Cegiełki na budowę</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Wmuruj swoją cegłę w kaplicę</h1>
          <p className="mt-4 text-lg text-ivory/90">
            Każda wpłacona cegiełka pojawia się na wirtualnym murze — z Twoim podpisem i intencją, którą polecimy
            Matce Bożej.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <BrickWall />
      </section>

      <section className="bg-secondary/60 py-16 tracery-bg">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Jak to działa" title="Trzy proste kroki" className="lg:mx-0 lg:text-left" />
            <ol className="space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lapis font-display text-gold-light">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-lg text-lapis-deep">{s.title}</p>
                    <p className="text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <AddBrickForm />
        </div>
      </section>
    </>
  );
}
