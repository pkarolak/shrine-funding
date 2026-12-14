"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon, MenuIcon } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/brand";
import { Cta } from "@/components/cta";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page grid h-[4.25rem] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Kapliczka Matki Bożej Gietrzwałdzkiej, strona główna" className="justify-self-start">
          <Logo />
        </Link>

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-line/80 bg-paper-light/80 p-1 shadow-[0_1px_2px_rgb(26_32_54/0.04)] lg:flex"
          aria-label="Główna nawigacja"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-1.5 text-[0.875rem] font-medium tracking-[-0.01em] transition-colors",
                isActive(item.href) ? "bg-royal text-paper" : "text-ink-soft hover:bg-ink/[0.05] hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end">
          <Cta href="/wplac" className="hidden h-10 px-5 text-[0.875rem] lg:inline-flex">
            Wpłać datek
          </Cta>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-[0.875rem] font-medium text-ink transition-colors hover:bg-ink/[0.04] lg:hidden"
              aria-label="Otwórz menu"
            >
              Menu
              <MenuIcon className="size-4" strokeWidth={2} />
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] max-w-sm border-line bg-paper">
              <SheetTitle className="px-6 pt-6">
                <Logo />
              </SheetTitle>
              <nav className="flex flex-col px-6 pt-6" aria-label="Menu mobilne">
                {[{ href: "/", label: "Strona główna" }, ...navItems].map((item) => {
                  const active = isActive(item.href) || (item.href === "/" && pathname === "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex items-center justify-between border-b border-line py-4 font-heading text-[1.625rem] font-medium tracking-[-0.03em]",
                        active ? "text-royal" : "text-ink",
                      )}
                    >
                      {item.label}
                      <ArrowUpRightIcon className="size-5 text-muted-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  );
                })}
                <div className="mt-8 grid gap-3" onClick={() => setOpen(false)}>
                  <Cta href="/wplac" className="w-full">
                    Wpłać datek
                  </Cta>
                  <Cta href="/talenty" variant="outline" className="w-full">
                    Podziel się talentem
                  </Cta>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
