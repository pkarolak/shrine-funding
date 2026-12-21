import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownIcon } from "lucide-react";

import { Etching } from "@/components/brand";
import { JoinForm } from "@/components/join-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dołącz do budowy kapliczki",
  description:
    "Na 150-lecie objawień w Gietrzwałdzie parafia na Morasku stawia kapliczkę z figurą Matki Bożej. Zgłoś się do pomocy przy budowie, do giełdy talentów albo zapisz się na wieści.",
};

const facts = [
  { label: "Gdzie", text: "Na wzniesieniu przy cmentarzu parafialnym, ul. Morasko, żeby Matka Boża roztaczała opiekę nad całą parafią." },
  { label: "Co", text: "Ceglany postument zwieńczony krzyżem, z przeszkloną wnęką na figurę Matki Bożej Gietrzwałdzkiej Królowej Polski." },
  { label: "Kiedy", text: "Poświęcenie 9 maja 2027 roku, w jubileusz 150-lecia objawień w Gietrzwałdzie." },
];

export default function JoinPage() {
  return (
    <>
      <section className="overflow-hidden pt-10 pb-16 sm:pt-14 lg:py-6">
        <div className="container-page grid items-center gap-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-0">
          <div className="animate-enter lg:col-span-6">
            <p className="eyebrow">150 lat objawień w Gietrzwałdzie</p>
            <h1 className="mt-5 text-[2.75rem] leading-[1.02] font-normal text-ink sm:text-[4rem]">
              Zbudujmy razem kapliczkę <span className="script script-inline text-clay">na Morasku</span>
            </h1>
            <p className="mt-6 max-w-[33rem] text-lg text-ink-soft">
              Przy cmentarzu parafialnym stanie kapliczka z figurą Matki Bożej Gietrzwałdzkiej Królowej Polski. Chcemy
              postawić ją wspólnie: własnymi rękami, talentami i modlitwą. Zostaw kontakt i zadeklaruj, jak chcesz
              pomóc, a odezwiemy się, gdy ruszymy.
            </p>
            <a href="#zgloszenie" className={cn(buttonVariants({ size: "xl" }), "group/button mt-8")}>
              Zgłoś się do pomocy
              <ArrowDownIcon aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-y-0.5" />
            </a>
          </div>

          <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-md outline outline-offset-[0.9rem] outline-gilt/70 lg:col-span-5 lg:col-start-8 lg:mr-[0.9rem] lg:ml-auto lg:h-[min(calc(100svh-12rem),38rem)] lg:w-auto lg:max-w-none">
            <div aria-hidden="true" className="stars absolute -top-10 -right-[50vw] -bottom-10 left-[30%] -z-10 bg-royal [--vault-shade:0.25]" />
            <div className="absolute inset-0 overflow-hidden bg-paper shadow-[0_30px_60px_-24px_rgb(10_16_36/0.7)]">
              <div className="absolute inset-x-[10%] inset-y-[6%]">
                <Image
                  src="/images/ryciny/figura.webp"
                  alt="Rycina: figura Matki Bożej Gietrzwałdzkiej Królowej Polski, Maryja na tronie, w koronie, z berłem i jabłkiem królewskim"
                  fill
                  priority
                  sizes="(min-width: 1024px) 26vw, 70vw"
                  className="animate-develop object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line/70 bg-sand/60 py-14 lg:py-16">
        <dl className="container-page grid gap-8 sm:grid-cols-3 sm:gap-10">
          {facts.map((f) => (
            <div key={f.label} className="border-t border-clay pt-5">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-3 text-lg text-ink">{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="zgloszenie" className="scroll-mt-6 py-16 sm:py-24 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <p className="eyebrow">Zgłoszenie</p>
              <h2 className="mt-4 text-[2.25rem] leading-[1.1] font-normal text-ink sm:text-[3rem]">
                Jak chcesz <span className="script script-inline text-clay">pomóc?</span>
              </h2>
              <p className="mt-5 text-ink-soft">
                Zgłoszenie do niczego nie zobowiązuje. Na jego podstawie koordynatorzy zaplanują prace i odezwą się do Ciebie
                mailem albo telefonicznie.
              </p>
              <Etching
                src="/images/ryciny/kapliczka-figura.webp"
                alt="Rycina: murowana kapliczka z krzyżem na szczycie i figurą Matki Bożej Królowej Polski we wnęce"
                className="mx-auto mt-10 hidden w-[75%] lg:block"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <JoinForm />
          </div>
        </div>
      </section>
    </>
  );
}
