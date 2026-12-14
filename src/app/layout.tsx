import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});

const text = Instrument_Sans({
  variable: "--font-text",
  subsets: ["latin", "latin-ext"],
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
  themeColor: "#f3f1ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${display.variable} ${text.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <div className="bg-ink px-4 py-2 text-center text-[0.8125rem] text-linen/80">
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
