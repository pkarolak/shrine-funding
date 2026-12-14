"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon, MenuIcon } from "lucide-react";
import { Fragment, useState } from "react";

import { Logo, Star } from "@/components/brand";
import { Cta } from "@/components/cta";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line-gilt bg-paper/90 backdrop-blur-xl after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-[4px] after:h-px after:bg-line-gilt/50">
      <div className="container-page grid h-[4.25rem] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Kapliczka Matki Bożej Gietrzwałdzkiej, strona główna" className="justify-self-start">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Główna nawigacja">
          {navItems.map((item, i) => {
            const active = isActive(item.href);
            return (
              <Fragment key={item.href}>
                {i > 0 && <Star className="size-2 text-gilt/70" />}
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative py-2 text-[0.9375rem] tracking-[-0.01em] transition-colors",
                    active ? "text-royal" : "text-ink-soft hover:text-royal",
                  )}
                >
                  <span className={cn("pb-0.5", !active && "link-draw")}>{item.label}</span>
                  {active && <Star className="absolute -bottom-2.5 left-1/2 size-2.5 -translate-x-1/2 text-gilt" />}
                </Link>
              </Fragment>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end">
          <Cta href="/wplac" className="hidden h-10 px-5 text-[0.875rem] ring-1 ring-gilt/50 ring-offset-2 ring-offset-paper lg:inline-flex">
            Wpłać datek
          </Cta>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-line-gilt px-4 text-[0.875rem] font-medium text-ink transition-colors hover:bg-gilt/10 lg:hidden"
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
                        "group flex items-center justify-between border-b border-line-gilt/60 py-4 font-heading text-[1.625rem] tracking-[-0.022em]",
                        active ? "text-royal" : "text-ink",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        {item.label}
                        {active && <Star className="size-3 text-gilt" />}
                      </span>
                      <ArrowUpRightIcon className="size-5 text-muted-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  );
                })}
                <div className="mt-8 grid gap-3" onClick={() => setOpen(false)}>
                  <Cta href="/wplac" className="w-full">
                    Wpłać datek
                  </Cta>
                  <Cta href="/talenty" variant="outline" className="w-full">
                    Skorzystaj z talentu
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
