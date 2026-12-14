import type { Metadata } from "next";
import Link from "next/link";

import { OrnamentDivider, RoseWindow, SectionHeading, StarCrown } from "@/components/ornaments";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gietrzwałd 1877 — historia objawień",
  description: "Historia objawień Matki Bożej w Gietrzwałdzie w 1877 roku.",
};

const timeline = [
  {
    date: "27 czerwca 1877",
    title: "Pierwsze objawienie",
    text: "Trzynastoletnia Justyna Szafryńska wraca z egzaminu przed Pierwszą Komunią. Przy kościele, na klonie, widzi jasną postać. Następnego dnia Pannę widzi także dwunastoletnia Barbara Samulowska.",
  },
  {
    date: "lato 1877",
    title: "„Jestem Najświętsza Panna Maryja Niepokalanie Poczęta”",
    text: "Na pytanie dziewcząt Pani przedstawia się i prosi: „Życzę sobie, abyście codziennie odmawiali różaniec”. Mówi po polsku — w języku, którego zaborca zakazywał w szkołach i urzędach.",
  },
  {
    date: "8 września 1877",
    title: "Błogosławieństwo źródła",
    text: "W święto Narodzenia Najświętszej Maryi Panny Matka Boża błogosławi źródełko nieopodal kościoła. Do dziś przybywają do niego pielgrzymi z całej Polski.",
  },
  {
    date: "16 września 1877",
    title: "Ostatnie objawienie",
    text: "Po blisko trzech miesiącach i około 160 objawieniach Maryja żegna się z widzącymi. Do Gietrzwałdu przybyły w tym czasie setki tysięcy ludzi — Polaków i Niemców, katolików z Warmii, Mazur i dalekich stron.",
  },
  {
    date: "1967",
    title: "Koronacja obrazu",
    text: "Kardynał Stefan Wyszyński koronuje obraz Matki Bożej Gietrzwałdzkiej. Trzy lata później świątynia otrzymuje tytuł bazyliki mniejszej.",
  },
  {
    date: "2 września 1977",
    title: "Uznanie przez Kościół",
    text: "W setną rocznicę biskup warmiński Józef Drzazga oficjalnie zatwierdza kult objawień. To jedyne objawienia maryjne w Polsce uznane przez Kościół.",
  },
  {
    date: "2027",
    title: "150-lecie objawień",
    text: "Jubileusz chcemy uczcić kaplicą na Morasku — cząstką Gietrzwałdu w Poznaniu.",
  },
];

export default function GietrzwaldPage() {
  return (
    <>
      <section className="relative overflow-hidden stained-glass py-20 text-ivory">
        <div className="absolute inset-0 tracery-bg-light opacity-60" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
          <div className="relative">
            <StarCrown className="absolute -inset-8 text-gold-light/70" />
            <RoseWindow className="size-40 animate-glow sm:size-48" />
          </div>
          <p className="mt-10 font-display text-xs tracking-[0.3em] text-gold-light uppercase">Warmia · 1877</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Objawienia w Gietrzwałdzie</h1>
          <p className="mt-6 max-w-2xl text-lg text-sky/90 sm:text-xl">
            Latem 1877 roku, w czasie zaborów i Kulturkampfu, Matka Boża przemówiła do dwóch warmińskich dziewczynek
            po polsku. Jej prośba o codzienny różaniec jest aktualna do dziś.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-brick">
          Gietrzwałd to niewielka wieś pod Olsztynem. Jej gotycki kościół Narodzenia Najświętszej Maryi Panny,
          rozbudowany w XIX wieku w duchu neogotyku i wypełniony renesansowym i barokowym wyposażeniem, od wieków
          gromadził Warmiaków na modlitwie. W 1877 roku stał się miejscem, o którym usłyszała cała Europa.
        </p>

        <OrnamentDivider className="my-14" />

        <ol className="relative space-y-10 border-l-2 border-gold/40 pl-8 sm:pl-10">
          {timeline.map((item, i) => (
            <li key={item.date} className="relative">
              <span className="absolute top-1 -left-[2.65rem] flex size-8 items-center justify-center rounded-full border-2 border-gold bg-lapis font-display text-xs text-gold-light sm:-left-[3.15rem]">
                {i + 1}
              </span>
              <p className="font-display text-sm tracking-[0.2em] text-gold-deep uppercase">{item.date}</p>
              <h2 className="mt-1 text-2xl text-lapis-deep">{item.title}</h2>
              <p className="mt-2 text-lg text-ink/85">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-lapis-deep py-20 text-ivory tracery-bg-light">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading eyebrow="Orędzie" title="Różaniec — prośba Matki Bożej" tone="light" />
          <blockquote className="font-quote text-3xl leading-snug text-ivory italic sm:text-4xl">
            „Życzę sobie, abyście codziennie odmawiali różaniec.”
          </blockquote>
          <p className="mt-6 text-lg text-sky/85">
            Nasza kaplica ma być miejscem, gdzie to wezwanie będzie żywe: na wspólny różaniec, cichą adorację i
            modlitwę w intencjach, które zapisujecie na cegiełkach.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/cegielki" className={cn(buttonVariants({ variant: "gold", size: "xl" }), "font-display uppercase")}>
              Dodaj cegiełkę z intencją
            </Link>
            <Link href="/wplac" className={cn(buttonVariants({ variant: "outline-light", size: "xl" }), "font-display uppercase")}>
              Wpłać datek
            </Link>
          </div>
          <p className="mt-10 text-sm text-sky/60">
            Tekst roboczy na potrzeby wersji pokazowej — do weryfikacji przez duszpasterzy.
          </p>
        </div>
      </section>
    </>
  );
}
