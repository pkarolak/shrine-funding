import Link from "next/link";

import { Monogram } from "@/components/brand";
import { NewsletterForm } from "@/components/newsletter-form";
import { navItems } from "@/lib/nav";
import { parish, photoCredits } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <section id="newsletter" className="stars relative overflow-hidden bg-royal-deep text-paper">
        <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="eyebrow text-clay-light!">Newsletter · raz w miesiącu</p>
            <h2 className="mt-5 text-[2.25rem] leading-[1.1] font-light sm:text-[3rem]">
              Bądź z nami
              <span className="script ml-3 text-[3.5rem] text-clay-light sm:text-[4.5rem]">w drodze</span>
            </h2>
            <p className="mt-5 max-w-md text-paper/75">
              Krótki list o tym, ile zebraliśmy, co dzieje się przy kapliczce i gdzie najbardziej potrzebna jest pomoc.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <NewsletterForm tone="inverse" />
          </div>
        </div>
      </section>

      <div className="bg-paper">
        <div className="container-page flex flex-col items-center py-16 text-center">
          <Monogram ornate className="w-44" />
          <p className="mt-4 font-serif text-[1.375rem] font-semibold tracking-[0.04em] text-ink">Kapliczka Gietrzwałdzka</p>
          <p className="mt-1 font-serif text-xs font-bold tracking-[0.26em] text-clay uppercase [font-variant-numeric:lining-nums]">
            Morasko · 1877–2027
          </p>
          <nav aria-label="Stopka" className="mt-10 w-full max-w-xs text-[1rem]">
            {[...navItems, { href: "/wplac", label: "Wpłać datek" }].map((item) => (
              <Link key={item.href} href={item.href} className="block border-t border-line py-3 hover:text-clay">
                {item.label}
              </Link>
            ))}
            <a href={parish.url} target="_blank" rel="noreferrer" className="block border-y border-line py-3 hover:text-clay">
              Strona parafii ↗
            </a>
          </nav>
          <p className="mt-8 text-sm text-muted-ink">
            {parish.name}, {parish.place}
          </p>
          <Link href="/panel" className="mt-2 text-sm text-muted-ink hover:text-clay">
            <span className="link-draw pb-0.5">Panel administratora (podgląd)</span>
          </Link>
          <p className="mt-8 max-w-3xl text-[0.8125rem] leading-relaxed text-muted-ink">
            Zdjęcia z Wikimedia Commons:{" "}
            {photoCredits.map((c, i) => (
              <span key={c.author}>
                <a href={c.url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-ink hover:underline">
                  {c.author}
                </a>{" "}
                ({c.license}){i < photoCredits.length - 1 ? ", " : ". "}
              </span>
            ))}
            Obraz Matki Bożej Gietrzwałdzkiej z bazyliki w Gietrzwałdzie. Kapliczka na zdjęciu we wpisie to kapliczka MB
            Swarzewskiej w Wejherowie, pokazana poglądowo. Ryciny przygotowane na potrzeby wersji pokazowej.
          </p>
        </div>
      </div>
    </footer>
  );
}
