import Image from "next/image";

import { Etching } from "@/components/brand";
import { CampaignProgress } from "@/components/campaign-progress";
import { Cta } from "@/components/cta";
import { Milestones } from "@/components/milestones";
import { ProgressSignup } from "@/components/newsletter-form";
import { PinnedChapters, type Chapter } from "@/components/pinned-chapters";
import { PostCard } from "@/components/post-card";
import { QuoteDay } from "@/components/quote-day";
import { TalentsCarousel } from "@/components/talents-carousel";
import { budget, formatPLN, posts } from "@/lib/data";

const chapters: Chapter[] = [
  {
    kicker: "Gietrzwałd, lato 1877",
    title: "Matka Boża przemawia po polsku",
    text: "W czasie zaborów Maryja ukazuje się na klonie przy kościele dwóm warmińskim dziewczynkom, Justynie i Barbarze. Mówi do nich w języku, którego zakazano w szkołach.",
    image: "/images/bazylika-zewnatrz.webp",
    alt: "Ceglana neogotycka bazylika Narodzenia NMP w Gietrzwałdzie",
  },
  {
    kicker: "Orędzie",
    title: "Prośba o codzienny różaniec",
    text: "To najważniejsze słowa z Gietrzwałdu. W 1977 roku Kościół uznał objawienia; to jedyne takie objawienia maryjne w Polsce.",
    image: "/images/ryciny/rozaniec.webp",
    alt: "Rycina: drewniany różaniec z krzyżykiem i medalikiem",
    etching: true,
  },
  {
    kicker: "Morasko, 9 maja 2027",
    title: "Cząstka Gietrzwałdu nad naszą parafią",
    text: "Na 150-lecie objawień stawiamy na wzniesieniu przy cmentarzu parafialnym kapliczkę z figurą Matki Bożej: miejsce, gdzie można przystanąć, zapalić znicz i odmówić dziesiątek.",
    image: "/images/swiece-wotywne.webp",
    alt: "Zapalone świece wotywne w ciemności",
  },
];

const ways = [
  {
    word: "Wpłać",
    text: "Przelew albo kod QR w aplikacji banku. Zajmuje minutę, a każda kwota przybliża nas do celu.",
    actions: [{ href: "/wplac", label: "Przejdź do wpłaty" }],
  },
  {
    word: "Giełda talentów",
    text: "Zamów u parafianina koszenie trawnika, korepetycje albo ciasto i zapłać za usługę datkiem na kapliczkę. A jeśli sam umiesz coś, co przyda się sąsiadom, dodaj swój talent do giełdy.",
    actions: [
      { href: "/talenty", label: "Przeglądaj talenty" },
      { href: "/talenty/dodaj", label: "Dodaj swój talent" },
    ],
  },
];

function SectionTitle({ eyebrow, title, accent, className }: { eyebrow: string; title: string; accent?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-[2.25rem] leading-[1.1] font-normal text-ink sm:text-[3rem]">
        {title}
        {accent && (
          <>
            <br />
            <span className="script script-inline text-clay">{accent}</span>
          </>
        )}
      </h2>
    </div>
  );
}

export default function HomePage() {
  const total = budget.reduce((s, b) => s + b.amount, 0);
  return (
    <>
      {/* hero */}
      <section className="overflow-hidden pt-10 pb-16 sm:pt-14 lg:py-6">
        <div className="container-page grid items-center gap-12 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-12 lg:gap-0">
          <div className="animate-enter lg:col-span-6">
            <p className="eyebrow">150 lat objawień w Gietrzwałdzie</p>
            <h1 className="mt-3 text-[2.5rem] leading-[1.05] font-normal text-ink sm:text-[3.25rem] xl:text-[3.5rem]">
              Kapliczka Matki Bożej Gietrzwałdzkiej
              <br />
              <span className="script script-inline text-clay">
                na Morasku
              </span>
            </h1>
            <p className="mt-4 max-w-[33rem] text-ink-soft">
              Na 150-lecie objawień chcemy postawić przy cmentarzu parafialnym na Morasku kapliczkę z figurą Matki
              Bożej Gietrzwałdzkiej Królowej Polski i poświęcić ją 9 maja 2027 roku. Możesz wpłacić datek albo skorzystać z usług parafian
              w giełdzie talentów.
            </p>
            <CampaignProgress compact className="mt-6 max-w-[30rem]" />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Cta href="/wplac">Wpłać datek</Cta>
              <Cta href="/talenty" variant="outline">
                Skorzystaj z talentu
              </Cta>
            </div>
          </div>

          <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-md outline outline-offset-[0.9rem] outline-gilt/70 lg:col-span-5 lg:col-start-8 lg:mr-[0.9rem] lg:ml-auto lg:h-[min(calc(100svh-14rem),38rem)] lg:w-auto lg:max-w-none">
            <div aria-hidden="true" className="stars absolute -top-10 -right-[50vw] -bottom-10 left-[30%] -z-10 bg-royal [--vault-shade:0.25]" />
            <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,var(--color-paper-light)_10%,var(--color-sand)_70%,var(--color-clay-light)_130%)] shadow-[0_30px_60px_-24px_rgb(10_16_36/0.7)]">
              <div className="absolute inset-x-[14%] top-[7%] bottom-[6%]">
                <Image
                  src="/images/figura-krolowa-polski.webp"
                  alt="Figura Matki Bożej Gietrzwałdzkiej Królowej Polski: Maryja na tronie, w koronie, z berłem i jabłkiem królewskim"
                  fill
                  priority
                  sizes="(min-width: 1024px) 18vw, 50vw"
                  className="animate-develop object-contain object-bottom drop-shadow-[0_18px_20px_rgb(42_35_33/0.35)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* talents */}
      <section className="border-y border-line/70 bg-sand/60 py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Giełda talentów</p>
              <h2 className="mt-3 text-[2rem] leading-[1.08] font-normal text-ink sm:text-[2.5rem]">
                Korzystajmy z naszych talentów, by wspólnie budować kapliczkę
              </h2>
              <p className="mt-4 text-ink-soft">
                Zamów u sąsiada koszenie trawnika, korepetycje albo ciasto na niedzielę i zapłać za nie datkiem na kapliczkę.
                To pełnoprawne wsparcie zbiórki, tak samo ważne jak przelew.
              </p>
            </div>
            <Cta href="/talenty" className="shrink-0 self-start lg:self-auto">
              Przeglądaj wszystkie
            </Cta>
          </div>
          <div className="mt-10">
            <TalentsCarousel />
          </div>
        </div>
      </section>

      <QuoteDay />

      <PinnedChapters
        header={
          <SectionTitle eyebrow="Od objawień do jubileuszu" title="Sto pięćdziesiąt lat" accent="jednej prośby" />
        }
        chapters={chapters}
        footer={<Cta href="/gietrzwald" variant="outline">Poznaj historię objawień</Cta>}
      />

      {/* the kapliczka */}
      <section id="kapliczka" className="relative scroll-mt-16 bg-sand py-24 lg:py-32">
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-0">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <Etching
              src="/images/ryciny/kapliczka-figura.webp"
              alt="Rycina: murowana kapliczka z krzyżem na szczycie i figurą Matki Bożej Królowej Polski w przeszklonej, ostrołukowej wnęce"
              className="mx-auto w-[85%]"
            />
            <p className="mt-3 text-center text-sm text-muted-ink">
              Tak ją sobie wyobrażamy
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionTitle eyebrow="Co chcemy postawić" title="Przydrożna kapliczka" accent="z figurą Maryi" />
            <p className="mt-6 max-w-xl text-lg text-ink-soft">
              Ceglany słup z krzyżem i przeszkloną wnęką stanie{" "}
              <strong className="font-semibold text-ink">na wzniesieniu przy cmentarzu parafialnym przy ul. Morasko</strong>,
              żeby Matka Boża roztaczała opiekę nad całą parafią.
            </p>
            <figure className="mt-8 flex max-w-xl items-center gap-6">
              <Image
                src="/images/figura-krolowa-polski.webp"
                alt="Figura Matki Bożej Gietrzwałdzkiej Królowej Polski: Maryja w koronie, z berłem i jabłkiem królewskim, na tronie z napisem Ave Maria gratia plena"
                width={341}
                height={706}
                sizes="6rem"
                className="h-auto w-20 shrink-0 drop-shadow-[0_12px_14px_rgb(42_35_33/0.3)] sm:w-24"
              />
              <figcaption className="text-ink-soft">
                We wnęce stanie figura Matki Bożej Gietrzwałdzkiej Królowej Polski.
                <span className="mt-1 block text-sm text-muted-ink">
                  Zdjęcie:{" "}
                  <a href="https://gietrzwald150.pl/" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">
                    gietrzwald150.pl
                  </a>
                </span>
              </figcaption>
            </figure>
            <dl className="mt-10 max-w-xl">
              {budget.map((b) => (
                <div key={b.label} className="flex items-baseline justify-between gap-6 border-t border-ink/20 py-3.5">
                  <dt className="text-ink-soft">{b.label}</dt>
                  <dd className="text-ink tabular-nums">{formatPLN(b.amount)}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-t border-ink/50 pt-4">
                <dt className="eyebrow">Razem</dt>
                <dd className="text-[2rem] leading-none font-medium text-ink tabular-nums">{formatPLN(total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ways */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionTitle eyebrow="Jak możesz pomóc" title="Wiele dróg" accent="prowadzi do naszej kapliczki" />
          <p className="mt-6 max-w-lg text-ink-soft">
            Każda z tych dróg jest tak samo ważna. Wybierz tę, która jest Ci najbliższa.
          </p>
          <ul className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
            {ways.map((w) => (
              <li key={w.word} className="flex flex-col border-t border-line pt-8">
                <p className="script text-[3.25rem] leading-none text-balance text-clay sm:text-[3.75rem]">{w.word}</p>
                <p className="mt-4 max-w-md text-ink-soft">{w.text}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {w.actions.map((a) => (
                    <Cta key={a.href} href={a.href} variant="outline" className="h-11">
                      {a.label}
                    </Cta>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* progress */}
      <section className="border-t border-line/70 bg-sand/60 py-24 lg:py-32">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionTitle eyebrow="Postępy" title="Wieści" accent="o kapliczce" />
            <Cta href="/postepy" variant="outline" className="shrink-0 self-start lg:self-auto">
              Wszystkie wpisy
            </Cta>
          </div>
          <Milestones className="mt-14 lg:mt-20" />
          <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-x-10">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
          <ProgressSignup className="mt-24 lg:mt-32" />
        </div>
      </section>

      {/* closing */}
      <section className="stars py-16 [--vault-shade:0.15] sm:py-24 lg:py-32">
        <div className="container-page">
          <div className="plaque mx-auto grid max-w-6xl items-center gap-10 bg-paper p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,var(--color-paper-light)_10%,var(--color-sand)_70%,var(--color-clay-light)_130%)] shadow-[0_24px_50px_-20px_rgb(5_10_30/0.5)] sm:max-w-xs lg:col-span-5 lg:max-w-none">
              <div className="absolute inset-x-[14%] top-[7%] bottom-[6%]">
                <Image
                  src="/images/figura-krolowa-polski.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, 45vw"
                  className="object-contain object-bottom drop-shadow-[0_18px_20px_rgb(42_35_33/0.35)]"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow">Poświęcenie · 9 maja 2027</p>
              <h2 className="mt-5 text-[2.25rem] leading-[1.12] font-normal text-ink sm:text-[3rem]">
                Postawmy razem kapliczkę, przy której będzie można{" "}
                <span className="script script-inline text-clay">przystanąć</span>
              </h2>
              <p className="mt-6 max-w-lg text-ink-soft">
                Każdy datek i każdy talent przybliża dzień, w którym na wzniesieniu przy cmentarzu parafialnym stanie figura
                Matki Bożej Gietrzwałdzkiej. Polecamy wszystkich darczyńców Jej opiece.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Cta href="/wplac">Wpłać datek</Cta>
                <Cta href="/talenty" variant="outline">
                  Skorzystaj z talentu
                </Cta>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
