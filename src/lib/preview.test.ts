import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createToken, isPasswordCorrect, isTokenValid, PREVIEW_DAYS } from "./preview";

const day = 86_400_000;

beforeEach(() => vi.stubEnv("PREVIEW_PASSWORD", "cztery losowe slowa tutaj"));
afterEach(() => vi.unstubAllEnvs());

describe("preview password", () => {
  it("accepts only the exact password", () => {
    expect(isPasswordCorrect("cztery losowe slowa tutaj")).toBe(true);
    for (const wrong of ["", "cztery", "CZTERY losowe slowa tutaj", null]) expect(isPasswordCorrect(wrong)).toBe(false);
  });
  it("accepts nothing when no password is configured", () => {
    vi.stubEnv("PREVIEW_PASSWORD", "");
    expect(isPasswordCorrect("")).toBe(false);
  });
});

describe("preview token", () => {
  it("is valid until it expires", () => {
    const token = createToken(0);
    expect(isTokenValid(token, (PREVIEW_DAYS - 1) * day)).toBe(true);
    expect(isTokenValid(token, (PREVIEW_DAYS + 1) * day)).toBe(false);
  });
  it("cannot be extended or invented", () => {
    const [, signature] = createToken(0).split(".");
    for (const forged of [`9999999999999.${signature}`, "9999999999999.", "9999999999999", "", undefined]) expect(isTokenValid(forged, 0)).toBe(false);
  });
  it("stops working when the password changes or is removed", () => {
    const token = createToken(0);
    vi.stubEnv("PREVIEW_PASSWORD", "inne haslo");
    expect(isTokenValid(token, 0)).toBe(false);
    vi.stubEnv("PREVIEW_PASSWORD", "");
    expect(isTokenValid(token, 0)).toBe(false);
  });
});
