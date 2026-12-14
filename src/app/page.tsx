import Image from "next/image";
import Link from "next/link";
import { CheckIcon, HandCoinsIcon, HeartHandshakeIcon, LandmarkIcon } from "lucide-react";

import { CampaignProgress } from "@/components/campaign-progress";
import { ChapelIllustration } from "@/components/chapel-illustration";
import { Countdown } from "@/components/countdown";
import { SectionHeading, StarCrown } from "@/components/ornaments";
import { PostCard } from "@/components/post-card";
import { TalentCard } from "@/components/talent-card";
import { buttonVariants } from "@/components/ui/button";
import { campaign, milestones, posts, talents } from "@/lib/data";
import { cn } from "@/lib/utils";

const ways = [
  {
    icon: HandCoinsIcon,
    title: "Wpłać datek",
    text: "Przelew lub kod QR w aplikacji banku — zajmie mniej niż minutę. Każda kwota się liczy.",
    href: "/wplac",
    cta: "Przejdź do wpłaty",
  },
  {
    icon: LandmarkIcon,
    title: "Kup cegiełkę",
    text: "Symboliczna cegła z Twoim podpisem lub intencją pojawi się na murze naszej kaplicy.",
    href: "/cegielki",
    cta: "Zobacz mur cegiełek",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Podziel się talentem",
    text: "Skoś trawnik, upiecz ciasto, udziel korepetycji. Kto skorzysta, wpłaca cegiełkę na budowę.",
    href: "/talenty",
    cta: "Przeglądaj talenty",
  },
];

export default function HomePage() {
  const progress = campaign.raised / campaign.goal;
  return (
    <>
      <section className="relative overflow-hidden stained-glass text-ivory">
        <div className="absolute inset-0 tracery-bg-light opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-14 pb-16 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pt-20 md:pb-24">
          <div className="animate-rise">
            <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase sm:text-sm">
              150 lat objawień · 1877 – 2027
            </p>
            <h1 className="mt-4 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Zbudujmy na Morasku kaplicę{" "}
              <span className="gold-text">Matki Bożej Gietrzwałdzkiej</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-sky/90 sm:text-xl">
              Na jubileusz jedynych w Polsce objawień maryjnych uznanych przez Kościół chcemy postawić przy naszym
              kościele miejsce modlitwy różańcowej. Dołóż do niego swoją cegiełkę — pieniędzmi albo talentem.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/wplac" className={cn(buttonVariants({ variant: "gold", size: "xl" }), "font-display uppercase")}>
                Wpłać datek
              </Link>
              <Link
                href="/talenty"
                className={cn(buttonVariants({ variant: "outline-light", size: "xl" }), "font-display uppercase")}
              >
                Zaoferuj talent
              </Link>
            </div>
            <Countdown target={campaign.jubileeStart} className="mt-10" />
          </div>
          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
            <StarCrown arc className="mx-auto -mb-16 w-[70%] text-gold-light/80" />
            <ChapelIllustration className="relative w-full drop-shadow-[0_20px_40px_rgb(0_0_0/0.35)]" progress={progress} />
            <p className="mt-3 text-center text-sm text-sky/80">
              Kaplica „rośnie” razem ze zbiórką — wypełnione cegły to {Math.round(progress * 100)}% celu.
            </p>
          </div>
        </div>
      </section>

      <section className="relative -mt-8 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-xl border border-gold/40 bg-ivory p-6 shadow-[0_20px_50px_-25px_rgb(15_30_61/0.5)] sm:p-8">
          <CampaignProgress />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/wplac" className={cn(buttonVariants({ size: "xl" }), "font-display uppercase")}>
              Dołóż się teraz
            </Link>
            <Link href="/cegielki" className={cn(buttonVariants({ variant: "outline", size: "xl" }), "font-display uppercase")}>
              Kup cegiełkę z intencją
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
          <figure className="relative mx-auto w-full max-w-lg">
            <div
              className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(230_199_122/0.55),transparent)] animate-glow"
              aria-hidden="true"
            />
            <StarCrown arc className="relative mx-auto -mb-12 w-[88%] text-gold" />
            <div className="pointed-arch relative aspect-[5/6] w-full bg-[linear-gradient(160deg,#f0d68e,#c2973f_40%,#8a6620_75%,#e6c77a)] p-[10px] shadow-[0_30px_60px_-25px_rgb(15_30_61/0.6)]">
              <div className="pointed-arch h-full w-full bg-lapis-deep p-[3px]">
                <div className="pointed-arch relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/matka-boza-gietrzwaldzka.webp"
                    alt="Obraz Matki Bożej Gietrzwałdzkiej z Dzieciątkiem Jezus na złotym tle"
                    fill
                    priority
                    sizes="(min-width: 768px) 32rem, 90vw"
                    className="object-cover object-[58%_20%]"
                  />
                  <div
                    className="absolute inset-0 shadow-[inset_0_0_60px_rgb(15_30_61/0.55)]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
            <figcaption className="relative mx-auto -mt-5 w-[82%] rounded-md border border-gold bg-lapis-deep px-4 py-3 text-center shadow-lg">
              <span className="block font-display text-sm tracking-[0.2em] text-gold-light uppercase">
                Matka Boża Gietrzwałdzka
              </span>
              <span className="block text-xs text-sky/80">Koronowany obraz z bazyliki w Gietrzwałdzie</span>
            </figcaption>
          </figure>
          <div>
            <p className="font-display text-xs tracking-[0.3em] text-gold-deep uppercase">Kim jesteśmy</p>
            <h2 className="mt-3 text-3xl text-lapis-deep sm:text-4xl">Wspólnota parafii na Morasku</h2>
            <div className="mt-6 space-y-4 text-lg text-ink/85">
              <p>
                Jesteśmy parafianami kościoła pw. Ścięcia św. Jana Chrzciciela w Poznaniu. Po pielgrzymce do
                Gietrzwałdu zapragnęliśmy mieć u siebie cząstkę tego sanktuarium — miejsce, gdzie można przyjść
                w ciszy, zapalić świecę i odmówić różaniec.
              </p>
              <p>
                Kaplica ma nawiązywać do bazyliki w Gietrzwałdzie: ceglany, neogotycki mur, ostrołukowy portal,
                rozeta i kopia koronowanego obrazu Matki Bożej. Chcemy ją poświęcić w roku jubileuszu.
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-gold pl-5">
              <p className="font-quote text-2xl leading-snug text-lapis-deep italic">
                „Życzę sobie, abyście codziennie odmawiali różaniec”
              </p>
              <footer className="mt-2 font-display text-xs tracking-[0.25em] text-gold-deep uppercase">
                Gietrzwałd, 1877
              </footer>
            </blockquote>
            <Link href="/gietrzwald" className={cn(buttonVariants({ variant: "link" }), "mt-6 h-auto px-0 font-display text-base tracking-wider")}>
              Poznaj historię objawień →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-secondary/60 py-20 tracery-bg">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Jak możesz pomóc"
            title="Trzy drogi do jednej kaplicy"
            lead="Nie każdy może dać pieniądze, ale każdy ma coś, czym może się podzielić."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ways.map((w) => (
              <div
                key={w.title}
                className="flex flex-col items-center rounded-b-lg border border-gold/35 bg-ivory px-6 pt-12 pb-8 text-center arch-top"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-lapis text-gold-light ring-4 ring-gold/30">
                  <w.icon className="size-8" />
                </span>
                <h3 className="mt-6 text-xl text-lapis-deep">{w.title}</h3>
                <p className="mt-3 text-muted-foreground">{w.text}</p>
                <Link href={w.href} className={cn(buttonVariants({ variant: "outline", size: "xl" }), "mt-6 w-full font-display text-sm uppercase")}>
                  {w.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Giełda talentów"
          title="Talenty parafian na rzecz kaplicy"
          lead="Wybierz usługę, umów się z autorem, a w zamian wpłać sugerowaną cegiełkę na budowę."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {talents.slice(0, 3).map((t) => (
            <TalentCard key={t.code} talent={t} />
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/talenty" className={cn(buttonVariants({ size: "xl" }), "font-display uppercase")}>
            Wszystkie talenty ({talents.length})
          </Link>
          <Link href="/talenty/dodaj" className={cn(buttonVariants({ variant: "outline", size: "xl" }), "font-display uppercase")}>
            Dodaj swój talent
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-lapis-deep py-20 text-ivory tracery-bg-light">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Postępy prac" title="Droga do poświęcenia" tone="light" className="text-left lg:mx-0 lg:text-left" />
            <ol className="relative mt-2 space-y-5 border-l border-gold-light/30 pl-6">
              {milestones.map((m) => (
                <li key={m.label} className="relative">
                  <span
                    className={cn(
                      "absolute top-1 -left-[2.05rem] flex size-5 items-center justify-center rounded-full border",
                      m.done ? "border-gold bg-gold text-lapis-deep" : "border-gold-light/50 bg-lapis-deep",
                    )}
                  >
                    {m.done && <CheckIcon className="size-3" />}
                  </span>
                  <p className={cn("font-display tracking-wide", m.done ? "text-ivory" : "text-sky/70")}>{m.label}</p>
                  <p className="text-sm text-gold-light/80">{m.date}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.slice(0, 2).map((p) => (
              <div key={p.slug} className="text-ink">
                <PostCard post={p} />
              </div>
            ))}
            <Link
              href="/postepy"
              className={cn(buttonVariants({ variant: "outline-light", size: "xl" }), "font-display uppercase sm:col-span-2")}
            >
              Wszystkie wpisy z budowy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
