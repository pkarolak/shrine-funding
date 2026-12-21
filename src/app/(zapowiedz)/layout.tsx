import Link from "next/link";

import { Logo, Mark } from "@/components/brand";
import { parish } from "@/lib/data";
import { controller } from "@/lib/signup";

export default function LaunchLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="border-b border-line-gilt bg-paper/95">
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <Link href="/dolacz" aria-label="Kapliczka Matki Bożej Gietrzwałdzkiej, strona główna">
            <Logo />
          </Link>
          <a
            href="/dolacz#zgloszenie"
            className="hidden h-11 items-center rounded-full bg-royal px-5 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-royal-deep sm:inline-flex"
          >
            Zgłoś się
          </a>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-line bg-paper">
        <div className="container-page flex flex-col items-center py-14 text-center">
          <Mark className="w-20" />
          <p className="mt-4 font-heading text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{parish.name}</p>
          <p className="mt-1 text-ink-soft">{controller.address}</p>
          <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.9375rem]">
            <a href={`mailto:${controller.email}`} className="hover:text-clay">
              {controller.email}
            </a>
            <a href={parish.url} target="_blank" rel="noreferrer" className="hover:text-clay">
              Strona parafii ↗
            </a>
            <Link href="/prywatnosc" className="hover:text-clay">
              Ochrona danych osobowych
            </Link>
          </p>
        </div>
      </footer>
    </>
  );
}
