import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Figtree } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Kapliczka Matki Bożej Gietrzwałdzkiej na Morasku",
    template: "%s · Kapliczka Gietrzwałdzka na Morasku",
  },
  description:
    "Na 150-lecie objawień w Gietrzwałdzie parafia na Morasku stawia przydrożną kapliczkę z kopią obrazu Matki Bożej. Wpłać datek albo podziel się talentem.",
};

export const viewport: Viewport = {
  themeColor: "#e4ddd5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${figtree.variable} ${cormorant.variable} ${allura.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <div className="bg-umber px-4 py-2 text-center text-[0.8125rem] text-paper/75">
          Wersja pokazowa: kwoty, talenty i wpisy są przykładowe, a formularze niczego nie wysyłają.
        </div>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster theme="light" position="top-center" />
      </body>
    </html>
  );
}
