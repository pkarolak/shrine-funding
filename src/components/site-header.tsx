"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useState } from "react";

import { Monogram } from "@/components/ornaments";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-lapis-deep/95 text-ivory backdrop-blur supports-backdrop-filter:bg-lapis-deep/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Monogram className="h-10 w-9 shrink-0" />
          <span className="leading-tight">
            <span className="block font-display text-[0.95rem] tracking-wider text-ivory">
              Kaplica Gietrzwałdzka
            </span>
            <span className="block text-xs text-gold-light/90">Parafia Morasko · Poznań</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Główna nawigacja">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 font-display text-[0.8rem] tracking-[0.12em] uppercase transition-colors hover:text-gold-light",
                isActive(item.href) ? "text-gold-light" : "text-ivory/85",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/wplac" className={cn(buttonVariants({ variant: "gold", size: "lg" }), "ml-3 px-5 font-display tracking-widest uppercase")}>
            Wpłać datek
          </Link>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex size-11 items-center justify-center rounded-md text-ivory hover:bg-ivory/10 md:hidden"
            aria-label="Otwórz menu"
          >
            <MenuIcon className="size-6" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[85%] border-gold/30 bg-lapis-deep text-ivory tracery-bg-light">
            <SheetTitle className="px-6 pt-6 font-display text-lg tracking-wider text-gold-light">Menu</SheetTitle>
            <nav className="flex flex-col gap-1 px-4" aria-label="Menu mobilne">
              <Link href="/" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-lg hover:bg-ivory/10">
                Strona główna
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-3 text-lg hover:bg-ivory/10",
                    isActive(item.href) && "text-gold-light",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/wplac"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "gold", size: "xl" }), "mt-4 font-display uppercase")}
              >
                Wpłać datek
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
