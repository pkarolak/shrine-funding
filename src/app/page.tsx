import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { Etching } from "@/components/brand";
import { CampaignProgress } from "@/components/campaign-progress";
import { Cta } from "@/components/cta";
import { PinnedChapters, type Chapter } from "@/components/pinned-chapters";
import { TalentCard } from "@/components/talent-card";
import { budget, formatDate, formatPLN, milestones, posts, talents } from "@/lib/data";
import { cn } from "@/lib/utils";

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
    kicker: "Morasko, lato 2027",
    title: "Cząstka Gietrzwałdu przy naszej drodze",
    text: "Na 150-lecie objawień stawiamy przydrożną kapliczkę z kopią obrazu: miejsce, gdzie można przystanąć, zapalić znicz i odmówić dziesiątek.",
    image: "/images/swiece-wotywne.webp",
    alt: "Zapalone świece wotywne w ciemności",
  },
];

const ways = [
  {
    word: "Wpłać",
    image: "/images/swiece-wotywne.webp",
    text: "Przelew albo kod QR w aplikacji banku. Zajmuje minutę, a każda kwota przybliża nas do celu.",
    href: "/wplac",
    action: "Przejdź do wpłaty",
  },
  {
    word: "Podziel się",
    image: "/images/bazylika-nawa.webp",
    text: "Skoś sąsiadowi trawnik, upiecz ciasto, poucz matematyki. Kto skorzysta z talentu, wpłaca datek na kapliczkę.",
    href: "/talenty",
    action: "Zobacz talenty",
  },
];

function SectionTitle({ eyebrow, title, accent, className }: { eyebrow: string; title: string; accent?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-[2.25rem] leading-[1.1] font-light text-ink sm:text-[3rem]">
        {title}
        {accent && <span className="script mt-1 block text-[3.5rem] leading-[0.95] text-clay sm:text-[4.5rem]">{accent}</span>}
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
            <h1 className="mt-3 text-[2.5rem] leading-[1.05] font-light text-ink sm:text-[3.25rem] xl:text-[3.5rem]">
              Kapliczka Matki Bożej Gietrzwałdzkiej
              <span className="script mt-1 block text-[3.75rem] leading-[0.9] text-clay sm:text-[4.75rem] xl:text-[5rem]">
                na Morasku
              </span>
            </h1>
            <p className="mt-4 max-w-[33rem] text-ink-soft">
              Na jubileusz objawień, latem 2027 roku, chcemy postawić przy drodze na Morasku przydrożną kapliczkę z ręcznie
              malowaną kopią obrazu.
            </p>
            <CampaignProgress compact className="mt-6 max-w-[30rem]" />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Cta href="/wplac">Wpłać datek</Cta>
              <Cta href="/talenty" variant="outline">
                Podziel się talentem
              </Cta>
            </div>
          </div>

          <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-md outline outline-offset-[0.9rem] outline-gilt/70 lg:col-span-5 lg:col-start-8 lg:mr-[0.9rem] lg:ml-auto lg:h-[min(calc(100svh-14rem),38rem)] lg:w-auto lg:max-w-none">
            <div aria-hidden="true" className="stars absolute -top-10 -right-[50vw] -bottom-10 left-[30%] -z-10 bg-royal" />
            <div className="absolute inset-0 overflow-hidden shadow-[0_30px_60px_-24px_rgb(10_16_36/0.7)]">
              <Image
                src="/images/matka-boza-gietrzwaldzka.webp"
                alt="Obraz Matki Bożej Gietrzwałdzkiej z Dzieciątkiem Jezus na złotym tle"
                fill
                priority
                sizes="(min-width: 1024px) 34vw, 90vw"
                className="animate-develop object-cover object-[60%_30%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* quote + bento */}
      <section className="pb-24 lg:pb-32">
        <div className="container-page">
          <div className="mx-auto max-w-4xl border-t border-line pt-16 text-center">
            <p className="eyebrow">Gietrzwałd, 1877</p>
            <p className="mt-4 font-serif text-[2rem] leading-[1.2] font-medium text-ink italic sm:text-[2.75rem]">
              „Życzę sobie, abyście codziennie odmawiali różaniec.”
            </p>
            <p className="mt-3 text-muted-ink">Słowa Matki Bożej do Justyny Szafryńskiej i Barbary Samulowskiej</p>
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-12">
            <Link
              href="/gietrzwald"
              className="group archival relative min-h-[26rem] lg:col-span-8 lg:row-span-2 lg:min-h-[36rem]"
            >
              <Image
                src="/images/bazylika-nawa.webp"
                alt="Wnętrze bazyliki w Gietrzwałdzie z wiernymi w ławkach"
                fill
                sizes="(min-width: 1024px) 60vw, 92vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 z-[1] bg-gradient-to-t from-royal-deep/85 via-royal-deep/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-[2] p-7 text-paper sm:p-10">
                <p className="eyebrow text-clay-light!">Historia objawień</p>
                <p className="script mt-1 text-[4rem] leading-none sm:text-[5.5rem]">Gietrzwałd</p>
                <p className="mt-2 inline-flex items-center gap-1 font-serif text-xl italic">
                  Poznaj historię <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                </p>
              </div>
            </Link>
            <Link
              href="/wplac"
              className="group stars-light relative flex min-h-[17rem] flex-col items-center justify-center bg-sand p-8 text-center transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-4"
            >
              <Etching
                src="/images/ryciny/rozaniec.webp"
                alt=""
                className="w-40 transition-transform duration-500 group-hover:rotate-[-4deg]"
              />
              <p className="mt-6 text-[1.75rem] leading-tight font-semibold text-ink">Wpłać datek</p>
              <p className="mt-1 inline-flex items-center gap-1 font-serif text-lg text-ink-soft italic">
                Dołóż się do kapliczki <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </p>
            </Link>
            <Link
              href="/talenty"
              className="group archival relative min-h-[17rem] lg:col-span-4"
            >
              <Image
                src="/images/bazylika-oltarz-swiece.webp"
                alt="Ołtarz boczny bazyliki w Gietrzwałdzie ze świecami"
                fill
                sizes="(min-width: 1024px) 30vw, 92vw"
                className="object-cover object-[50%_70%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 z-[1] bg-royal-deep/50" />
              <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center p-8 text-center text-paper">
                <p className="text-[1.75rem] leading-tight font-semibold">Podziel się talentem</p>
                <p className="mt-1 inline-flex items-center gap-1 font-serif text-lg italic">
                  Zobacz giełdę talentów <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* statement */}
      <section aria-label="Od Gietrzwałdu do Moraska" className="relative overflow-hidden">
        <div className="border-t border-line">
          <div className="container-page relative">
            <Etching
              src="/images/ryciny/klon.webp"
              alt=""
              className="absolute top-2 left-[-2rem] hidden w-[22rem] md:block lg:w-[26rem]"
            />
            <p className="py-2 font-serif text-[5rem] leading-none font-light tracking-[-0.01em] text-royal sm:text-[8rem] md:pl-[18rem] lg:pl-[22rem] lg:text-[11rem]">
              Gietrzwałd
            </p>
          </div>
        </div>
        <div className="border-y border-line">
          <div className="container-page">
            <p className="py-2 text-right font-serif text-[4.25rem] leading-none whitespace-nowrap font-light tracking-[-0.01em] text-royal [font-variant-numeric:lining-nums] sm:text-[8rem] lg:text-[11rem]">
              <span className="script mr-3 align-middle text-[2.25rem] font-normal tracking-normal whitespace-nowrap text-clay sm:mr-4 sm:text-[5rem] lg:text-[6rem]">
                do Moraska
              </span>
              1877
            </p>
          </div>
        </div>
      </section>

      <PinnedChapters
        header={
          <SectionTitle eyebrow="Od objawień do jubileuszu" title="Sto pięćdziesiąt lat" accent="jednej prośby" />
        }
        chapters={chapters}
        footer={<Cta href="/gietrzwald" variant="outline">Poznaj historię objawień</Cta>}
      />

      {/* the kapliczka */}
      <section id="kapliczka" className="stars-light relative scroll-mt-16 bg-sand py-24 lg:py-32">
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-0">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <Etching
              src="/images/ryciny/kapliczka.webp"
              alt="Rycina: drewniana kapliczka przydrożna na słupie z obrazem Matki Bożej, ławką i dzikimi różami"
              className="mx-auto w-[85%]"
            />
            <p className="script -mt-2 rotate-[-4deg] text-center text-[2.5rem] text-clay sm:text-[3rem]">
              tak ją sobie wyobrażamy
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionTitle eyebrow="Co chcemy postawić" title="Przydrożna kapliczka" accent="z kopią obrazu" />
            <p className="mt-6 max-w-xl text-lg text-ink-soft">
              Taka, jakich wiele przy wielkopolskich drogach: na słupie albo w niewielkiej wnęce, z obrazem za szybą,
              ławką i różami wokół. Na krótką modlitwę w drodze do pracy, do szkoły i na cmentarz. Ostateczny kształt
              i miejsce wybierzemy razem z księdzem proboszczem.
            </p>
            <dl className="mt-10 max-w-xl">
              {budget.map((b) => (
                <div key={b.label} className="flex items-baseline justify-between gap-6 border-t border-ink/20 py-3.5">
                  <dt className="text-ink-soft">{b.label}</dt>
                  <dd className="text-ink tabular-nums">{formatPLN(b.amount)}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-t border-ink/50 pt-4">
                <dt className="eyebrow">Razem</dt>
                <dd className="text-[2rem] leading-none font-light text-ink tabular-nums">{formatPLN(total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ways */}
      <section className="py-24 lg:py-32">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-6">
            <SectionTitle eyebrow="Jak możesz pomóc" title="Dwie drogi" accent="do jednej kapliczki" />
            <p className="mt-6 max-w-lg text-ink-soft">
              Nie każdy może dać pieniądze, ale każdy ma coś, czym może się podzielić. Wybierz drogę, która jest Ci bliższa.
            </p>
            <ul className="mt-12">
              {ways.map((w) => (
                <li key={w.word} className="grid grid-cols-[5.5rem_1fr] items-center gap-6 border-b border-line py-8 first:border-t sm:grid-cols-[7rem_1fr]">
                  <div className="archival relative size-20 self-start rounded-full sm:size-24">
                    <Image src={w.image} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div>
                    <p className="script -ml-8 text-[3.25rem] whitespace-nowrap text-clay sm:-ml-10 sm:text-[3.75rem]">{w.word}</p>
                    <p className="mt-2 max-w-md text-ink-soft">{w.text}</p>
                    <Cta href={w.href} variant="outline" className="mt-5 h-11">
                      {w.action}
                    </Cta>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="archival absolute top-0 left-0 aspect-[4/3] w-[80%]">
              <Image src="/images/swiece-wotywne.webp" alt="" fill sizes="30vw" className="object-cover" />
            </div>
            <div className="archival absolute top-[38%] right-0 aspect-[3/4] w-[62%] shadow-[0_30px_60px_-30px_rgb(42_35_33/0.7)]">
              <Image src="/images/bazylika-oltarz-swiece.webp" alt="" fill sizes="25vw" className="object-cover" />
            </div>
            <p className="script absolute top-[62%] left-0 rotate-[-6deg] text-[3.75rem] leading-[0.85] text-ink">
              Bóg
              <br />
              <span className="pl-6">zapłać</span>
            </p>
          </div>
        </div>
      </section>

      {/* talents */}
      <section className="relative bg-sand py-24 lg:py-32">
        <div className="container-page relative">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle eyebrow="Giełda talentów" title="Talenty parafian" accent="na rzecz kapliczki" />
            <Cta href="/talenty" variant="outline" className="shrink-0">
              Wszystkie talenty ({talents.length})
            </Cta>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {talents.slice(0, 3).map((t) => (
              <TalentCard key={t.code} talent={t} />
            ))}
          </div>
        </div>
      </section>

      {/* progress gallery */}
      <section className="stars relative overflow-hidden bg-royal-deep py-24 text-paper lg:py-32">
        <div className="container-page relative">
          <p className="eyebrow text-center text-clay-light!">Postępy · krok po kroku do poświęcenia</p>
          <ol className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3">
            {milestones.map((m) => (
              <li key={m.label} className={cn("flex items-center gap-2 text-[0.9375rem]", m.done ? "text-paper" : "text-paper/50")}>
                <span className={cn("size-2 rotate-45", m.done ? "bg-clay-light" : "border border-paper/40")} aria-hidden="true" />
                {m.label}
                {m.done && <span className="sr-only">(zrobione)</span>}
              </li>
            ))}
          </ol>
        </div>
        <div className="relative mt-16">
          <div className="absolute inset-x-0 top-[38%] h-px bg-paper/40" aria-hidden="true" />
          <div className="container-page relative grid gap-12 sm:grid-cols-3 sm:gap-8">
            {posts.slice(0, 3).map((p, i) => (
              <Link key={p.slug} href={`/postepy/${p.slug}`} className={cn("group block", i === 1 && "sm:mt-10")}>
                <div className="archival relative aspect-[4/3.4]">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 640px) 30vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-5 text-center font-serif text-[0.9375rem] tracking-[0.12em] text-paper/60 uppercase">
                  {formatDate(p.date)}
                </p>
                <p className="mt-1 text-center text-[1.1875rem] leading-snug">
                  <span className="link-draw pb-0.5 group-hover:bg-[length:100%_1px]">{p.title}</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-14 flex justify-center">
          <Cta href="/postepy" variant="outline-inverse">
            Wszystkie wpisy
          </Cta>
        </div>
      </section>

      {/* closing */}
      <section className="stars relative overflow-hidden bg-royal py-24 text-paper lg:py-32">
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-0">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] outline outline-offset-[0.9rem] outline-gilt/60 sm:max-w-sm lg:col-span-4 lg:col-start-2">
            <div className="absolute inset-0 overflow-hidden shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
              <Image
                src="/images/matka-boza-gietrzwaldzka.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 28vw, 80vw"
                className="object-cover object-[62%_28%]"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-clay-light!">Jubileusz 150-lecia · lato 2027</p>
            <h2 className="mt-5 text-[2.25rem] leading-[1.12] font-light sm:text-[3rem]">
              Postawmy razem kapliczkę, przy której będzie można
              <span className="script ml-2 text-[3.5rem] text-clay-light sm:text-[4.25rem]">przystanąć</span>
            </h2>
            <p className="mt-6 max-w-lg text-paper/75">
              Każdy datek i każdy talent przybliża dzień, w którym przy drodze na Morasku stanie obraz Matki Bożej
              Gietrzwałdzkiej. Polecamy wszystkich darczyńców Jej opiece.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Cta href="/wplac" variant="inverse">
                Wpłać datek
              </Cta>
              <Cta href="/talenty" variant="outline-inverse">
                Podziel się talentem
              </Cta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
