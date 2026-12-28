import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownIcon } from "lucide-react";

import { JoinForm } from "@/components/join-form";
import { buttonVariants } from "@/components/ui/button";
import { baseOpenGraph, isLaunchMode } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dołącz do budowy kapliczki",
  description:
    "Na 150-lecie objawień w Gietrzwałdzie parafia na Morasku stawia kapliczkę z figurą Matki Bożej. Zgłoś się do pomocy przy budowie, do giełdy talentów albo zapisz się na wieści.",
  alternates: { canonical: isLaunchMode() ? "/" : "/dolacz" },
  openGraph: {
    ...baseOpenGraph,
    title: "Zbudujmy kapliczkę na Morasku",
    description: "Na 150-lecie objawień w Gietrzwałdzie stawiamy kapliczkę Matki Bożej przy cmentarzu na Morasku. Zgłoś się do pomocy.",
    // Next.js drops a parent opengraph-image when this page sets openGraph without images
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Rycina kapliczki z figurą Matki Bożej i napis „Zbudujmy kapliczkę na Morasku”", type: "image/png" }],
  },
};

export default function JoinPage() {
  return (
    <>
      <section className="overflow-hidden border-b border-line/70 pt-8 pb-12 sm:pt-12 lg:py-12">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-0">
          <div className="animate-enter lg:col-span-6">
            <p className="eyebrow">150 lat objawień w Gietrzwałdzie</p>
            <h1 className="mt-4 text-[2.5rem] leading-[1.04] font-normal text-ink sm:text-[3.25rem]">
              Zbudujmy kapliczkę <span className="script script-inline text-clay">na Morasku</span>
            </h1>
            <div className="mt-5 max-w-[34rem] space-y-4 text-lg text-ink-soft">
              <p>
                Z okazji <strong className="font-semibold text-clay">150-lecia objawień w Gietrzwałdzie</strong> chcemy w
                maju 2027 roku postawić <strong className="font-semibold text-clay">kapliczkę Matki Bożej</strong> przy
                cmentarzu na Morasku.
              </p>
              <p>Zostaw kontakt, jeżeli chcesz włączyć się w to dzieło albo śledzić jego postępy.</p>
            </div>
            <a href="#zgloszenie" className={cn(buttonVariants({ size: "xl" }), "group/button mt-8 w-full sm:w-auto")}>
              Zgłoś się do pomocy
              <ArrowDownIcon aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-y-0.5" />
            </a>
          </div>

          <div className="relative isolate mx-auto aspect-[3/4] w-[calc(100%-2rem)] max-w-xs outline outline-offset-[0.9rem] outline-gilt/70 sm:max-w-md lg:col-span-6 lg:mr-[0.9rem] lg:ml-auto lg:w-full lg:max-w-none">
            <div aria-hidden="true" className="stars absolute -top-7 -right-[50vw] -bottom-7 left-[18%] lg:-top-14 lg:-bottom-14 -z-10 bg-royal [--vault-shade:0.25]" />
            <div className="absolute inset-0 overflow-hidden bg-paper shadow-[0_30px_60px_-24px_rgb(10_16_36/0.7)]">
              <Image
                src="/images/ryciny/kapliczka-figura.webp"
                alt="Rycina: murowana kapliczka z krzyżem na szczycie i figurą Matki Bożej Królowej Polski we wnęce"
                fill
                priority
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 28rem, 24rem"
                className="animate-develop object-contain p-[4%] mix-blend-multiply"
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
                Czy chcesz nam <span className="script script-inline text-clay">pomóc?</span>
              </h2>
              <p className="mt-5 text-ink-soft">
                Zgłoszenie do niczego nie zobowiązuje. Koordynatorzy zaplanują prace i odezwą się mailem albo
                telefonicznie.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <JoinForm talentForm={!isLaunchMode()} />
          </div>
        </div>
      </section>
    </>
  );
}
