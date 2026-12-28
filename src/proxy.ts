import { NextResponse, type NextRequest } from "next/server";

import { isPreviewEnabled, isTokenValid, PREVIEW_COOKIE } from "@/lib/preview";
import { isLaunchMode } from "@/lib/site";

const launchPages = ["/dolacz", "/prywatnosc"];

/* the parish fills in content before the full site goes live */
const isPanel = (pathname: string) => pathname === "/studio" || pathname.startsWith("/studio/") || pathname === "/api/sanity/revalidate";

const previewPages = ["/podglad", "/api/podglad"];

/* short address printed on the parish leaflet (QR code) */
const leafletPath = "/pomoc";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === leafletPath) return NextResponse.rewrite(new URL("/dolacz", request.url));
  if (!isLaunchMode()) return NextResponse.next();

  if (isPreviewEnabled() && previewPages.includes(pathname)) return NextResponse.next();
  if (isTokenValid(request.cookies.get(PREVIEW_COOKIE)?.value)) return NextResponse.next({ headers: { "X-Robots-Tag": "noindex" } });

  if (pathname === "/") return NextResponse.rewrite(new URL("/dolacz", request.url));
  if (launchPages.includes(pathname) || isPanel(pathname)) return NextResponse.next();
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  // skip Next internals, well-known URIs, public/ images and metadata files — not app paths that merely end in a suffix
  matcher: ["/((?!_next/static|_next/image|_next/|__next|\\.well-known/|images/|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$|opengraph-image\\.png$|icon$|icon\\.svg$).*)"],
};
