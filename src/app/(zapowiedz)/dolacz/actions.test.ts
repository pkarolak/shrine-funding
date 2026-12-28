import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { consentVersion, controller } from "@/lib/signup";

import { submitSignup } from "./actions";

const idle = { status: "idle" } as const;
const form = (extra: Record<string, string> = {}) => {
  const f = new FormData();
  const fields = { firstName: "Anna", lastName: "Nowak", email: "anna@example.pl", newsletter: "on", consentData: "on", consentContact: "on", ...extra };
  for (const [key, value] of Object.entries(fields)) f.append(key, value);
  return f;
};

beforeEach(() => {
  vi.stubEnv("SIGNUP_WEBHOOK_URL", "https://script.example/exec");
  vi.stubEnv("SIGNUP_WEBHOOK_SECRET", "s3cret");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("submitSignup", () => {
  it("forwards a valid sign-up with the secret and the consent version", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);

    expect(await submitSignup(idle, form())).toEqual({ status: "success", firstName: "Anna" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://script.example/exec");
    expect(JSON.parse(init.body)).toMatchObject({ secret: "s3cret", consentVersion, email: "anna@example.pl", newsletter: true });
  });

  it("tells the user to write in when the sheet rejects the sign-up", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ ok: false, error: "unauthorized" })));
    const result = await submitSignup(idle, form());
    expect(result.status).toBe("error");
    expect(result.status === "error" && result.message).toContain(controller.email);
  });

  it("pretends success for bots that fill the honeypot, without storing anything", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await submitSignup(idle, form({ website: "http://spam.example" }))).toEqual({ status: "success", firstName: "" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("pretends success when the form is filled faster than the honeypot threshold, without storing anything", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await submitSignup(idle, form({ startedAt: String(Date.now()) }))).toEqual({ status: "success", firstName: "" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("tells the user to write in when the webhook request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));
    const result = await submitSignup(idle, form());
    expect(result.status).toBe("error");
    expect(result.status === "error" && result.message).toContain(controller.email);
  });

  it("refuses to accept sign-ups in production when the webhook is not configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SIGNUP_WEBHOOK_URL", "");
    expect((await submitSignup(idle, form())).status).toBe("error");
  });
});
