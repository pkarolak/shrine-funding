import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { isTokenValid, PREVIEW_COOKIE } from "@/lib/preview";

import { POST } from "./route";

const origin = "https://kapliczkamorasko.pl";
const send = (fields: Record<string, string>) =>
  POST(new NextRequest(`${origin}/api/podglad`, { method: "POST", body: new URLSearchParams(fields), headers: { "content-type": "application/x-www-form-urlencoded" } }));

beforeEach(() => vi.stubEnv("PREVIEW_PASSWORD", "dobre haslo"));
afterEach(() => vi.unstubAllEnvs());

describe("preview sign-in", () => {
  it("opens the site for the right password", async () => {
    const res = await send({ haslo: "dobre haslo" });
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/");
    expect(isTokenValid(res.cookies.get(PREVIEW_COOKIE)?.value)).toBe(true);
    expect(res.headers.get("set-cookie")).toMatch(/HttpOnly/i);
  });
  it("returns to the form for a wrong password", async () => {
    const res = await send({ haslo: "zle" });
    expect(res.headers.get("location")).toBe("/podglad?blad=1");
    expect(res.headers.get("set-cookie")).toBeNull();
  });
  it("leaves the preview", async () => {
    const res = await send({ wyjdz: "1" });
    expect(res.headers.get("location")).toBe("/");
    expect(res.headers.get("set-cookie")).toMatch(/Max-Age=0|1970/);
  });
});
