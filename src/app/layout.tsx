import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
});

// GUST Font License: ship the original files unmodified (no subsetting or format conversion)
const poltawski = localFont({
  src: "../fonts/antykwa-poltawskiego/antpolt-italic.otf",
  style: "italic",
  weight: "400",
  variable: "--font-poltawski",
  fallback: ["Georgia", "serif"],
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
  themeColor: "#f4efe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${inter.variable} ${interTight.variable} ${poltawski.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <div className="bg-royal-deep px-4 py-2 text-center text-[0.8125rem] text-gilt-light/85">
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
