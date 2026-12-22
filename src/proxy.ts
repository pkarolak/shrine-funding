import { NextResponse, type NextRequest } from "next/server";

import { isLaunchMode } from "@/lib/site";

const launchPages = ["/dolacz", "/prywatnosc"];

/* short address printed on the parish leaflet (QR code) */
const leafletPath = "/pomoc";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === leafletPath) return NextResponse.rewrite(new URL("/dolacz", request.url));
  if (!isLaunchMode()) return NextResponse.next();

  if (pathname === "/") return NextResponse.rewrite(new URL("/dolacz", request.url));
  if (launchPages.includes(pathname)) return NextResponse.next();
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  // skip Next.js internals (/_next, dev-only /__nextjs_*), well-known URIs and anything with a file extension
  matcher: ["/((?!_next/|__next|\\.well-known/|.*\\.[\\w]+$).*)"],
};
