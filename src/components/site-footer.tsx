import Link from "next/link";

import { NewsletterForm } from "@/components/newsletter-form";
import { Wordmark } from "@/components/site-header";
import { navItems } from "@/lib/nav";
import { parish, photoCredits } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer id="newsletter" className="mt-auto bg-ink text-linen">
      <div className="container-page grid gap-14 py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <h2 className="font-display text-[2.5rem] leading-[1.05] tracking-[-0.01em] sm:text-[3.25rem]">
            Raz w miesiącu: <span className="italic text-linen/70">ile zebraliśmy i co dalej.</span>
          </h2>
          <p className="mt-5 max-w-md text-linen/70">
            Krótki list o postępach przy kapliczce, nowych talentach i tym, gdzie najbardziej potrzebna jest pomoc.
          </p>
          <div className="mt-8 max-w-lg">
            <NewsletterForm tone="inverse" />
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
          <nav aria-label="Stopka" className="flex flex-col gap-3 text-[0.9375rem]">
            <p className="eyebrow text-linen/50!">Strona</p>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit text-linen/85 hover:text-linen">
                <span className="link-draw pb-0.5">{item.label}</span>
              </Link>
            ))}
            <Link href="/wplac" className="w-fit text-linen/85 hover:text-linen">
              <span className="link-draw pb-0.5">Wpłać datek</span>
            </Link>
          </nav>
          <div className="flex flex-col gap-3 text-[0.9375rem]">
            <p className="eyebrow text-linen/50!">Parafia</p>
            <p className="text-linen/85">
              {parish.name}
              <br />
              {parish.place}
            </p>
            <a href={parish.url} target="_blank" rel="noreferrer" className="w-fit text-linen/85 hover:text-linen">
              <span className="link-draw pb-0.5">parafiamorasko.pl ↗</span>
            </a>
            <Link href="/panel" className="w-fit text-linen/85 hover:text-linen">
              <span className="link-draw pb-0.5">Panel administratora (podgląd)</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-line-inverse">
        <div className="container-page flex flex-col gap-4 py-8 text-[0.8125rem] text-linen/55 lg:flex-row lg:items-end lg:justify-between">
          <Wordmark inverse className="shrink-0" />
          <p className="max-w-3xl lg:text-right">
            Zdjęcia z Wikimedia Commons:{" "}
            {photoCredits.map((c, i) => (
              <span key={c.author}>
                <a href={c.url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-linen hover:underline">
                  {c.author}
                </a>{" "}
                ({c.license}){i < photoCredits.length - 1 ? ", " : ". "}
              </span>
            ))}
            Obraz Matki Bożej Gietrzwałdzkiej z bazyliki w Gietrzwałdzie. Kapliczka na zdjęciach to kapliczka MB
            Swarzewskiej w Wejherowie, pokazana poglądowo.
          </p>
        </div>
      </div>
    </footer>
  );
}
