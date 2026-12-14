import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, EB_Garamond } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const display = Cinzel({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
});

const body = EB_Garamond({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

const quote = Cormorant_Garamond({
  variable: "--font-quote",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Kaplica Matki Bożej Gietrzwałdzkiej — Parafia Morasko",
    template: "%s · Kaplica Gietrzwałdzka na Morasku",
  },
  description:
    "Budujemy kaplicę Matki Bożej Gietrzwałdzkiej na 150-lecie objawień. Wpłać datek, kup cegiełkę albo podziel się swoim talentem.",
};

export const viewport: Viewport = {
  themeColor: "#0f1e3d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${display.variable} ${body.variable} ${quote.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <div className="bg-gold/90 px-4 py-1.5 text-center text-sm text-lapis-deep">
          Wersja pokazowa — kwoty, talenty i wpisy są przykładowe, formularze niczego nie wysyłają.
        </div>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster theme="light" position="top-center" />
      </body>
    </html>
  );
}
