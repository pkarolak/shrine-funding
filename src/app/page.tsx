import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { CampaignProgress } from "@/components/campaign-progress";
import { DaysLeft } from "@/components/countdown";
import { Cta, TextLink } from "@/components/cta";
import { PinnedChapters, type Chapter } from "@/components/pinned-chapters";
import { PostRow } from "@/components/post-card";
import { TalentCard } from "@/components/talent-card";
import { budget, campaign, formatPLN, milestones, posts, talents } from "@/lib/data";
import { cn } from "@/lib/utils";

const chapters: Chapter[] = [
  {
    kicker: "Gietrzwałd, lato 1877",
    title: "Matka Boża przemawia po polsku",
    text: "W czasie zaborów Maryja ukazuje się dwóm warmińskim dziewczynkom, Justynie i Barbarze. Mówi do nich w języku, którego zakazano w szkołach.",
    image: "/images/bazylika-zewnatrz.webp",
    alt: "Ceglana neogotycka bazylika Narodzenia NMP w Gietrzwałdzie",
  },
  {
    kicker: "Orędzie",
    title: "Prośba o codzienny różaniec",
    text: "To najważniejsze słowa z Gietrzwałdu. W 1977 roku Kościół uznał objawienia; to jedyne takie objawienia maryjne w Polsce.",
    image: "/images/bazylika-oltarz-swiece.webp",
    alt: "Ołtarz boczny bazyliki w Gietrzwałdzie z zapalonymi świecami",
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
    href: "/wplac",
    title: "Wpłać datek",
    text: "Przelew albo kod QR w aplikacji banku. Zajmuje minutę, a każda kwota przybliża nas do celu.",
    action: "Przejdź do wpłaty",
  },
  {
    href: "/talenty",
    title: "Podziel się talentem",
    text: "Skoś sąsiadowi trawnik, upiecz ciasto, poucz matematyki. Kto skorzysta, wpłaca datek na kapliczkę.",
    action: "Zobacz talenty",
  },
];

export default function HomePage() {
  const total = budget.reduce((s, b) => s + b.amount, 0);
  return (
    <>
      <section className="pt-10 pb-20 sm:pt-14 lg:pt-16 lg:pb-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="animate-enter lg:col-span-5">
            <p className="eyebrow">150 lat objawień w Gietrzwałdzie · 1877–2027</p>
            <h1 className="mt-6 font-display text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3.5rem] xl:text-[4.5rem]">
              Kapliczka Matki Bożej Gietrzwałdzkiej <span className="text-muted-ink italic">na Morasku</span>
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg text-ink-soft">
              Na jubileusz objawień, latem 2027 roku, chcemy postawić przy drodze na Morasku przydrożną kapliczkę z ręcznie
              malowaną kopią obrazu. Zbieramy na nią {formatPLN(campaign.goal)}.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Cta href="/wplac">Wpłać datek</Cta>
              <Cta href="/talenty" variant="outline">
                Podziel się talentem
              </Cta>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src="/images/matka-boza-gietrzwaldzka.webp"
                alt="Obraz Matki Bożej Gietrzwałdzkiej z Dzieciątkiem Jezus na złotym tle"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="animate-develop object-cover object-[60%_30%]"
              />
            </div>
            <div className="relative mx-4 -mt-16 rounded-xl border border-line bg-card p-5 sm:mx-auto sm:max-w-sm lg:absolute lg:bottom-8 lg:-left-16 lg:mx-0 lg:mt-0 lg:w-80">
              <CampaignProgress compact />
              <p className="mt-4 border-t border-line pt-3 text-sm text-muted-ink">
                Do jubileuszu: <span className="font-medium text-ink"><DaysLeft target={campaign.jubileeStart} /> dni</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PinnedChapters
        className="bg-surface"
        title={
          <>
            Od Gietrzwałdu <span className="text-muted-ink italic">do Moraska</span>
          </>
        }
        lead="Sto pięćdziesiąt lat temu Matka Boża poprosiła o różaniec. Chcemy, żeby ta prośba miała swoje miejsce także u nas."
        chapters={chapters}
        footer={<TextLink href="/gietrzwald">Poznaj historię objawień</TextLink>}
      />

      <section id="kapliczka" className="scroll-mt-20 py-24 lg:py-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-xl lg:col-span-5">
            <Image
              src="/images/kapliczka-obraz.webp"
              alt="Przydrożna kapliczka z obrazem Matki Bożej za szybą, wśród drzew"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">Co chcemy postawić</p>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-[3.5rem]">
              Przydrożna kapliczka <span className="text-muted-ink italic">z kopią obrazu</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">
              Taka, jakich wiele przy wielkopolskich drogach: na słupie albo w niewielkiej wnęce, z obrazem za szybą,
              ławką i różami wokół. Na krótką modlitwę w drodze do pracy, do szkoły i na cmentarz.
            </p>
            <p className="mt-4 max-w-xl text-muted-ink">
              Na zdjęciu kapliczka Matki Bożej Swarzewskiej w Wejherowie: mniej więcej tak ją sobie wyobrażamy.
              Ostateczny kształt i miejsce wybierzemy razem z księdzem proboszczem.
            </p>
            <dl className="mt-10 max-w-xl">
              {budget.map((b) => (
                <div key={b.label} className="flex items-baseline justify-between gap-6 border-t border-line py-3.5">
                  <dt className="text-ink-soft">{b.label}</dt>
                  <dd className="text-ink tabular-nums">{formatPLN(b.amount)}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-t border-line-strong py-3.5">
                <dt className="font-medium text-ink">Razem</dt>
                <dd className="font-display text-[1.75rem] leading-none text-ink tabular-nums">{formatPLN(total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 lg:py-32">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Jak możesz pomóc</p>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-[3.5rem]">
              Dwie drogi <span className="text-muted-ink italic">do jednej kapliczki</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {ways.map((w, i) => (
              <Link
                key={w.href}
                href={w.href}
                className="group flex min-h-80 flex-col rounded-xl border border-line bg-linen p-8 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none sm:p-10"
              >
                <span className="font-display text-[1.375rem] text-muted-ink italic">0{i + 1}</span>
                <h3 className="mt-auto pt-12 font-display text-[2.25rem] leading-[1.05] tracking-[-0.01em] text-ink sm:text-[2.75rem]">
                  {w.title}
                </h3>
                <p className="mt-4 max-w-md text-ink-soft">{w.text}</p>
                <span className="mt-8 inline-flex items-center gap-3 font-medium text-ink">
                  <span className="flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-harbour group-hover:bg-harbour group-hover:text-white">
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </span>
                  {w.action}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Giełda talentów</p>
              <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-[3.5rem]">
                Talenty parafian
              </h2>
              <p className="mt-5 text-lg text-ink-soft">
                Wybierz usługę, umów się z autorem, a w zamian wpłać sugerowany datek na kapliczkę.
              </p>
            </div>
            <TextLink href="/talenty" className="shrink-0">
              Wszystkie talenty ({talents.length})
            </TextLink>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {talents.slice(0, 3).map((t) => (
              <TalentCard key={t.code} talent={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 lg:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-4">
            <p className="eyebrow">Postępy</p>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-[3.5rem]">
              Krok po kroku <span className="text-muted-ink italic">do poświęcenia</span>
            </h2>
            <ol className="mt-10">
              {milestones.map((m) => (
                <li key={m.label} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
                  <span className={cn("flex items-center gap-3", m.done ? "text-ink" : "text-muted-ink")}>
                    <span
                      className={cn("size-2 shrink-0 rounded-full", m.done ? "bg-harbour" : "border border-line-strong")}
                      aria-hidden="true"
                    />
                    {m.label}
                    {m.done && <span className="sr-only">(zrobione)</span>}
                  </span>
                  <span className="text-sm text-muted-ink">{m.date}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {posts.slice(0, 3).map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
            <div className="border-t border-line pt-8">
              <TextLink href="/postepy">Wszystkie wpisy</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 lg:py-40">
        <div className="container-page text-center">
          <p className="mx-auto max-w-5xl font-display text-[2.5rem] leading-[1.08] tracking-[-0.015em] text-ink italic sm:text-[4rem] lg:text-[5rem]">
            „Życzę sobie, abyście codziennie odmawiali różaniec.”
          </p>
          <p className="mt-6 text-muted-ink">Matka Boża w Gietrzwałdzie, 1877</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta href="/wplac">Wpłać datek</Cta>
            <Cta href="/talenty" variant="outline">
              Podziel się talentem
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
