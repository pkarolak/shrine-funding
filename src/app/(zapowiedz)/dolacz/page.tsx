import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownIcon } from "lucide-react";

import { JoinForm } from "@/components/join-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dołącz do budowy kapliczki",
  description:
    "Na 150-lecie objawień w Gietrzwałdzie parafia na Morasku stawia kapliczkę z figurą Matki Bożej. Zgłoś się do pomocy przy budowie, do giełdy talentów albo zapisz się na wieści.",
};

const facts = [
  { label: "Gdzie", text: "Na wzniesieniu przy cmentarzu parafialnym, ul. Morasko." },
  { label: "Co", text: "Ceglany postument zwieńczony krzyżem, z przeszkloną wnęką na figurę Matki Bożej Gietrzwałdzkiej Królowej Polski." },
  { label: "Kiedy", text: "Poświęcenie 9 maja 2027 roku." },
];

export default function JoinPage() {
  return (
    <>
      <section className="overflow-hidden border-b border-line/70 pt-8 pb-12 sm:pt-12 lg:py-12">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="animate-enter lg:col-span-7">
            <p className="eyebrow">150 lat objawień w Gietrzwałdzie</p>
            <h1 className="mt-4 text-[2.5rem] leading-[1.04] font-normal text-ink sm:text-[3.25rem]">
              Zbudujmy razem kapliczkę <span className="script script-inline text-clay">na Morasku</span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg text-ink-soft">
              Chcemy postawić ją wspólnie: własnymi rękami, talentami i modlitwą. Zostaw kontakt i zadeklaruj, jak
              chcesz pomóc, a odezwiemy się, gdy ruszymy.
            </p>
            <dl className="mt-7 grid max-w-[34rem] gap-3 border-t border-line pt-6 text-ink">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[4.5rem_1fr] gap-3">
                  <dt className="eyebrow pt-1">{f.label}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
            <a href="#zgloszenie" className={cn(buttonVariants({ size: "xl" }), "group/button mt-8")}>
              Zgłoś się do pomocy
              <ArrowDownIcon aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-y-0.5" />
            </a>
          </div>

          <div className="relative isolate mx-auto aspect-[3/4] w-full max-w-[18rem] outline outline-offset-[0.75rem] outline-gilt/70 sm:max-w-xs lg:col-span-4 lg:col-start-9 lg:mr-[0.75rem] lg:ml-auto lg:w-full">
            <div aria-hidden="true" className="stars absolute -top-12 -right-[50vw] -bottom-12 left-[30%] -z-10 bg-royal [--vault-shade:0.25]" />
            <div className="absolute inset-0 overflow-hidden bg-paper shadow-[0_30px_60px_-24px_rgb(10_16_36/0.7)]">
              <Image
                src="/images/ryciny/kapliczka-figura.webp"
                alt="Rycina: murowana kapliczka z krzyżem na szczycie i figurą Matki Bożej Królowej Polski we wnęce"
                fill
                priority
                sizes="(min-width: 1024px) 22vw, 18rem"
                className="animate-develop object-contain p-[6%] mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="zgloszenie" className="scroll-mt-6 py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <p className="eyebrow">Zgłoszenie</p>
              <h2 className="mt-4 text-[2.25rem] leading-[1.1] font-normal text-ink sm:text-[3rem]">
                Jak chcesz <span className="script script-inline text-clay">pomóc?</span>
              </h2>
              <p className="mt-5 text-ink-soft">
                Zgłoszenie do niczego nie zobowiązuje. Koordynatorzy zaplanują prace i odezwą się mailem albo
                telefonicznie.
              </p>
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
