import { createHmac } from "node:crypto";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTag = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidateTag }));

import { POST } from "./route";

const secret = "test-secret";

/* same scheme as Sanity: HMAC-SHA256 of "<timestamp>.<body>", base64url */
function request(body: object, key = secret) {
  const payload = JSON.stringify(body);
  const t = 1_800_000_000_000;
  const v1 = createHmac("sha256", key).update(`${t}.${payload}`).digest("base64url");
  return new NextRequest("https://kapliczkamorasko.pl/api/sanity/revalidate", {
    method: "POST",
    body: payload,
    headers: { "content-type": "application/json", "sanity-webhook-signature": `t=${t},v1=${v1}` },
  });
}

beforeEach(() => vi.stubEnv("SANITY_REVALIDATE_SECRET", secret));
afterEach(() => {
  vi.unstubAllEnvs();
  revalidateTag.mockClear();
});

describe("Sanity webhook", () => {
  it("refreshes the changed content type at once", async () => {
    const res = await POST(request({ _type: "milestone" }));
    expect(res.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledExactlyOnceWith("milestone", { expire: 0 });
  }, 10_000);

  it("rejects a wrong signature", async () => {
    const res = await POST(request({ _type: "milestone" }, "other"));
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  }, 10_000);

  it("rejects everything when the secret is not configured", async () => {
    vi.stubEnv("SANITY_REVALIDATE_SECRET", "");
    expect((await POST(request({ _type: "milestone" }))).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("ignores unknown types", async () => {
    expect((await POST(request({ _type: "secretStuff" }))).status).toBe(400);
    expect(revalidateTag).not.toHaveBeenCalled();
  }, 10_000);
});
