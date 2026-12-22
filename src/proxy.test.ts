import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { proxy } from "./proxy";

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
  it("sends demo pages back to /", () => {
    for (const path of ["/wplac", "/talenty", "/panel", "/postepy/startujemy-ze-zbiorka"]) {
      const res = run(path);
      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe(`${origin}/`);
    }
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
