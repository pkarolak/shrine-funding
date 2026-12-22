import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import localFont from "next/font/local";

import { Toaster } from "@/components/ui/sonner";
import { baseOpenGraph, siteUrl } from "@/lib/site";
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
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kapliczka Matki Bożej Gietrzwałdzkiej na Morasku",
    template: "%s · Kapliczka Gietrzwałdzka na Morasku",
  },
  description:
    "Na 150-lecie objawień w Gietrzwałdzie parafia na Morasku stawia przydrożną kapliczkę z figurą Matki Bożej. Wpłać datek albo podziel się talentem.",
  openGraph: baseOpenGraph,
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${inter.variable} ${interTight.variable} ${poltawski.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster theme="light" position="top-center" />
      </body>
    </html>
  );
}
