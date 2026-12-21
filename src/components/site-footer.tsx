import Link from "next/link";

import { Mark } from "@/components/brand";
import { navItems } from "@/lib/nav";
import { parish, photoCredits } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <div className="bg-paper">
        <div className="container-page flex flex-col items-center py-16 text-center">
          <Mark className="w-28" />
          <p className="mt-4 font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">Kapliczka Gietrzwałdzka</p>
          <p className="mt-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-clay uppercase">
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
            Obraz Matki Bożej Gietrzwałdzkiej z bazyliki w Gietrzwałdzie. Zdjęcie figury Matki Bożej Królowej Polski:{" "}
            <a href="https://gietrzwald150.pl/" target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-ink hover:underline">
              gietrzwald150.pl
            </a>
            . Ryciny przygotowane na potrzeby wersji pokazowej.
          </p>
        </div>
      </div>
    </footer>
  );
}
