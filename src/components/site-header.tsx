"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useState } from "react";

import { Cta } from "@/components/cta";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Wordmark({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn("block leading-none", className)}>
      <span className={cn("block font-display text-[1.45rem] tracking-[-0.01em]", inverse ? "text-linen" : "text-ink")}>
        Kapliczka Gietrzwałdzka
      </span>
      <span className={cn("mt-1 block text-[0.75rem] tracking-[0.06em]", inverse ? "text-linen/60" : "text-muted-ink")}>
        Parafia Morasko · Poznań
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-linen/90 backdrop-blur-md">
      <div className="container-page grid h-[4.5rem] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="w-fit" onClick={() => setOpen(false)} aria-label="Kapliczka Gietrzwałdzka, strona główna">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Główna nawigacja">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2.5 text-[0.9375rem] transition-colors hover:text-ink",
                isActive(item.href) ? "text-ink" : "text-muted-ink",
              )}
            >
              <span className={cn("link-draw pb-0.5", isActive(item.href) && "bg-[length:100%_1px]")}>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden justify-end lg:flex">
          <Cta href="/wplac" className="h-11">
            Wpłać datek
          </Cta>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex size-11 items-center justify-center justify-self-end rounded-full text-ink hover:bg-ink/5 lg:hidden"
            aria-label="Otwórz menu"
          >
            <MenuIcon className="size-6" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[88%] max-w-sm border-line bg-linen">
            <SheetTitle className="px-6 pt-6">
              <Wordmark />
            </SheetTitle>
            <nav className="flex flex-col px-6 pt-4" aria-label="Menu mobilne">
              {[{ href: "/", label: "Strona główna" }, ...navItems].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "border-b border-line py-4 font-display text-[1.75rem] leading-none",
                    isActive(item.href) || (item.href === "/" && pathname === "/") ? "text-harbour" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              ))}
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
    </header>
  );
}
