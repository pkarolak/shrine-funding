import Link from "next/link";

import { navItems } from "@/lib/nav";
import { NewsletterForm } from "@/components/newsletter-form";
import { Monogram, OrnamentDivider } from "@/components/ornaments";
import { parish } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer id="newsletter" className="relative mt-auto overflow-hidden bg-lapis-deep text-ivory tracery-bg-light">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs tracking-[0.3em] text-gold-light uppercase">Newsletter</p>
          <h2 className="mt-3 text-2xl sm:text-3xl">Bądź z nami na każdym etapie budowy</h2>
          <p className="mt-3 text-sky/85">
            Raz w miesiącu: ile zebraliśmy, co się wydarzyło i gdzie najbardziej potrzebna jest pomoc.
          </p>
          <div className="mt-6 text-left">
            <NewsletterForm tone="light" />
          </div>
        </div>

        <OrnamentDivider tone="light" className="my-12" />

        <div className="grid gap-10 text-sm sm:grid-cols-3">
          <div className="flex gap-3">
            <Monogram className="h-12 w-10 shrink-0" />
            <div>
              <p className="font-display tracking-wider">Kaplica Matki Bożej Gietrzwałdzkiej</p>
              <p className="mt-1 text-sky/75">
                {parish.name}
                <br />
                {parish.place}
              </p>
            </div>
          </div>
          <nav aria-label="Stopka" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sky/85 hover:text-gold-light">
                {item.label}
              </Link>
            ))}
            <Link href="/wplac" className="text-sky/85 hover:text-gold-light">
              Wpłać datek
            </Link>
          </nav>
          <div className="flex flex-col gap-2">
            <a href={parish.url} target="_blank" rel="noreferrer" className="text-sky/85 hover:text-gold-light">
              Strona parafii ↗
            </a>
            <Link href="/panel" className="text-sky/85 hover:text-gold-light">
              Panel administratora (podgląd)
            </Link>
            <p className="mt-2 text-sky/60">„Życzę sobie, abyście codziennie odmawiali różaniec” — Gietrzwałd 1877</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
