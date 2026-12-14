"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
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

  const navLink = (item: { href: string; label: string }) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={isActive(item.href) ? "page" : undefined}
      className={cn("px-3 py-3 text-[0.75rem] font-medium tracking-[0.16em] uppercase transition-colors hover:text-clay", isActive(item.href) ? "text-clay" : "text-ink")}
    >
      <span className={cn("link-draw pb-0.5", isActive(item.href) && "bg-[length:100%_1px]")}>{item.label}</span>
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line-gilt bg-paper/97 backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Kapliczka Matki Bożej Gietrzwałdzkiej, strona główna">
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <nav className="flex items-center gap-1" aria-label="Główna nawigacja">
            {navItems.map(navLink)}
          </nav>
          <Cta href="/wplac" className="ml-5 h-11 px-6" arrow={false}>
            Wpłać datek
          </Cta>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-ink/5 lg:hidden"
            aria-label="Otwórz menu"
          >
            <MenuIcon className="size-6" strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent side="right" className="w-[88%] max-w-sm border-line bg-paper">
            <SheetTitle className="px-6 pt-6">
              <Logo />
            </SheetTitle>
            <nav className="flex flex-col px-6 pt-4" aria-label="Menu mobilne">
              {[{ href: "/", label: "Strona główna" }, ...navItems].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "border-b border-line py-4 text-[1.5rem] font-light",
                    isActive(item.href) || (item.href === "/" && pathname === "/") ? "text-clay" : "text-ink",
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
