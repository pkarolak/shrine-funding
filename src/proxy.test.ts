import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createToken, PREVIEW_COOKIE } from "@/lib/preview";

import { config, proxy } from "./proxy";

const origin = "https://kapliczkamorasko.pl";
const run = (path: string) => proxy(new NextRequest(new URL(path, origin)));
const rewrittenTo = (res: Response) => res.headers.get("x-middleware-rewrite");
const passedThrough = (res: Response) => res.headers.get("x-middleware-next") === "1";

afterEach(() => vi.unstubAllEnvs());

describe("proxy in launch mode", () => {
  beforeEach(() => vi.stubEnv("SITE_MODE", "zapowiedz"));

  it("serves the landing at /", () => expect(rewrittenTo(run("/"))).toBe(`${origin}/dolacz`));
  it("serves the landing at the leaflet address /pomoc", () => expect(rewrittenTo(run("/pomoc"))).toBe(`${origin}/dolacz`));
  it("lets the landing and the privacy notice through", () => {
    expect(passedThrough(run("/dolacz"))).toBe(true);
    expect(passedThrough(run("/prywatnosc"))).toBe(true);
  });
  it("lets the parish panel and the Sanity webhook through", () => {
    for (const path of ["/studio", "/studio/structure/milestone", "/api/sanity/revalidate"]) {
      expect(passedThrough(run(path)), path).toBe(true);
    }
  });
  it("sends the rest of the site back to /", () => {
    for (const path of ["/wplac", "/talenty", "/postepy/fundament", "/studiox", "/api/inne"]) {
      const res = run(path);
      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe(`${origin}/`);
    }
  });
});

describe("password preview in launch mode", () => {
  beforeEach(() => {
    vi.stubEnv("SITE_MODE", "zapowiedz");
    vi.stubEnv("PREVIEW_PASSWORD", "dobre haslo");
  });
  const visit = (path: string, token: string) => proxy(new NextRequest(new URL(path, origin), { headers: { cookie: `${PREVIEW_COOKIE}=${token}` } }));

  it("shows the full site, hidden from search engines", () => {
    for (const path of ["/", "/wplac", "/postepy"]) {
      const res = visit(path, createToken());
      expect(passedThrough(res), path).toBe(true);
      expect(res.headers.get("x-robots-tag")).toBe("noindex");
    }
  });
  it("keeps the leaflet address on the form", () => expect(rewrittenTo(visit("/pomoc", createToken()))).toBe(`${origin}/dolacz`));
  it("ignores a forged cookie", () => {
    expect(rewrittenTo(visit("/", "9999999999999.abc"))).toBe(`${origin}/dolacz`);
    expect(visit("/wplac", "9999999999999.abc").status).toBe(307);
  });
  it("offers the sign-in page only when a password is configured", () => {
    expect(passedThrough(run("/podglad"))).toBe(true);
    expect(passedThrough(run("/api/podglad"))).toBe(true);
    vi.stubEnv("PREVIEW_PASSWORD", "");
    expect(run("/podglad").status).toBe(307);
  });
});

describe("proxy with the full site", () => {
  beforeEach(() => vi.stubEnv("SITE_MODE", ""));

  it("still sends the leaflet address to the form", () => expect(rewrittenTo(run("/pomoc"))).toBe(`${origin}/dolacz`));
  it("passes other pages through", () => {
    expect(passedThrough(run("/"))).toBe(true);
    expect(passedThrough(run("/wplac"))).toBe(true);
  });
});

const matches = (url: string) => unstable_doesMiddlewareMatch({ config, url });

describe("proxy matcher", () => {
  it("runs on app paths, including those that end in a dotted suffix", () => {
    for (const path of ["/", "/pomoc", "/dolacz", "/talenty/TAL-001.html", "/postepy/x.rsc"]) {
      expect(matches(path), path).toBe(true);
    }
  });
  it("skips Next internals, public images and metadata files", () => {
    for (const path of ["/_next/static/chunks/a.js", "/images/ryciny/figura.webp", "/robots.txt", "/sitemap.xml", "/opengraph-image.png", "/favicon.ico"]) {
      expect(matches(path), path).toBe(false);
    }
  });
});
