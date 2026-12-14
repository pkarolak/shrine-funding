import type { Metadata } from "next";
import Image from "next/image";

import { Cta } from "@/components/cta";

export const metadata: Metadata = {
  title: "Gietrzwałd 1877: historia objawień",
  description: "Historia objawień Matki Bożej w Gietrzwałdzie w 1877 roku, jedynych objawień maryjnych w Polsce uznanych przez Kościół.",
};

const timeline = [
  {
    date: "27 czerwca 1877",
    title: "Pierwsze objawienie",
    text: "Trzynastoletnia Justyna Szafryńska wraca z egzaminu przed Pierwszą Komunią. Przy kościele, na klonie, widzi jasną postać. Następnego dnia Pannę widzi także dwunastoletnia Barbara Samulowska.",
  },
  {
    date: "Lato 1877",
    title: "„Jestem Najświętsza Panna Maryja Niepokalanie Poczęta”",
    text: "Na pytanie dziewcząt Pani przedstawia się i prosi o codzienny różaniec. Mówi po polsku, w języku, którego zaborca zakazywał w szkołach i urzędach.",
  },
  {
    date: "8 września 1877",
    title: "Błogosławieństwo źródła",
    text: "W święto Narodzenia Najświętszej Maryi Panny Matka Boża błogosławi źródełko nieopodal kościoła. Do dziś przybywają do niego pielgrzymi z całej Polski.",
  },
  {
    date: "16 września 1877",
    title: "Ostatnie objawienie",
    text: "Po blisko trzech miesiącach i około 160 objawieniach Maryja żegna się z widzącymi. Do Gietrzwałdu przybyły w tym czasie setki tysięcy ludzi z Warmii, Mazur i dalekich stron.",
  },
  {
    date: "1967",
    title: "Koronacja obrazu",
    text: "Kardynał Stefan Wyszyński koronuje obraz Matki Bożej Gietrzwałdzkiej. Trzy lata później świątynia otrzymuje tytuł bazyliki mniejszej.",
  },
  {
    date: "2 września 1977",
    title: "Uznanie przez Kościół",
    text: "W setną rocznicę biskup warmiński Józef Drzazga zatwierdza kult objawień. To jedyne objawienia maryjne w Polsce uznane przez Kościół.",
  },
  {
    date: "2027",
    title: "150-lecie objawień",
    text: "Jubileusz chcemy uczcić przydrożną kapliczką z kopią obrazu na Morasku: cząstką Gietrzwałdu w Poznaniu.",
  },
];

export default function GietrzwaldPage() {
  return (
    <>
      <section className="pt-10 pb-20 sm:pt-14 lg:pt-16 lg:pb-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="animate-enter lg:col-span-5">
            <p className="eyebrow">Warmia · 27 czerwca – 16 września 1877</p>
            <h1 className="mt-6 font-light text-[2.5rem] leading-[1.02] text-ink sm:text-[3.5rem] xl:text-[4.5rem]">
              Objawienia <span className="script text-[1.4em] leading-none text-clay">w Gietrzwałdzie</span>
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg text-ink-soft">
              Latem 1877 roku, w czasie zaborów i Kulturkampfu, Matka Boża przemówiła po polsku do dwóch warmińskich
              dziewczynek. To jedyne objawienia maryjne w Polsce uznane przez Kościół.
            </p>
          </div>
          <div className="archival relative aspect-[4/3] outline outline-clay/60 outline-offset-[0.9rem] lg:col-span-6 lg:col-start-7">
            <Image
              src="/images/bazylika-zewnatrz.webp"
              alt="Ceglana neogotycka bazylika Narodzenia NMP w Gietrzwałdzie"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 lg:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-4">
            <p className="eyebrow">Kalendarium</p>
            <h2 className="mt-5 font-light text-[2.5rem] leading-[1.04] text-ink sm:text-[3.5rem]">
              Sto pięćdziesiąt lat <span className="script text-[1.4em] leading-none text-clay">w siedmiu datach</span>
            </h2>
            <p className="mt-6 max-w-sm text-ink-soft">
              Gietrzwałd to niewielka wieś pod Olsztynem. Jej gotycki kościół, rozbudowany w XIX wieku w duchu neogotyku,
              w 1877 roku stał się miejscem, o którym usłyszała cała Europa.
            </p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {timeline.map((item) => (
              <li key={item.date} className="grid gap-2 border-t border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="script text-[2.25rem] leading-none text-clay">{item.date}</p>
                <div>
                  <h3 className="text-[1.3125rem] leading-snug font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 text-ink-soft">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="group archival relative aspect-[4/5] lg:col-span-5">
            <Image
              src="/images/bazylika-sklepienie.webp"
              alt="Neogotyckie sklepienie bazyliki w Gietrzwałdzie z polichromią Matki Bożej z Dzieciątkiem"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-[50%_45%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">Orędzie</p>
            <p className="mt-6 font-serif text-[2.25rem] leading-[1.15] font-medium text-ink italic sm:text-[3rem]">
              „Życzę sobie, abyście codziennie odmawiali różaniec.”
            </p>
            <p className="mt-8 max-w-xl text-lg text-ink-soft">
              Nasza kapliczka ma być miejscem, gdzie to wezwanie będzie żywe: na wspólny różaniec w maju i październiku,
              na krótką modlitwę w drodze i na intencje, które przyniesiemy Matce Bożej.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Cta href="/wplac">Wpłać datek</Cta>
              <Cta href="/talenty" variant="outline">
                Podziel się talentem
              </Cta>
            </div>
            <p className="mt-10 text-sm text-muted-ink">
              Tekst roboczy na potrzeby wersji pokazowej, do weryfikacji przez duszpasterzy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
