import { afterEach, describe, expect, it, vi } from "vitest";

import sitemap from "./sitemap";

afterEach(() => vi.unstubAllEnvs());

describe("sitemap", () => {
  it("lists only the landing and the privacy notice in launch mode", () => {
    vi.stubEnv("SITE_MODE", "zapowiedz");
    expect(sitemap().map((e) => e.url)).toEqual(["https://kapliczkamorasko.pl", "https://kapliczkamorasko.pl/prywatnosc"]);
  });

  it("lists the public pages of the full site", () => {
    vi.stubEnv("SITE_MODE", "");
    expect(sitemap().map((e) => e.url)).toContain("https://kapliczkamorasko.pl/wplac");
  });
});
