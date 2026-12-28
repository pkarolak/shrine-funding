import { createHmac } from "node:crypto";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTag = vi.hoisted(() => vi.fn());
const sendToSheet = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidateTag }));
vi.mock("@/lib/sheet", () => ({ sendToSheet }));

import { POST } from "./route";

const secret = "test-secret";

/* same scheme as Sanity: HMAC-SHA256 of "<timestamp>.<body>", base64url */
function request(body: object, key = secret, operation = "update") {
  const payload = JSON.stringify(body);
  const t = 1_800_000_000_000;
  const v1 = createHmac("sha256", key).update(`${t}.${payload}`).digest("base64url");
  return new NextRequest("https://kapliczkamorasko.pl/api/sanity/revalidate", {
    method: "POST",
    body: payload,
    headers: { "content-type": "application/json", "sanity-webhook-signature": `t=${t},v1=${v1}`, "sanity-operation": operation },
  });
}

beforeEach(() => vi.stubEnv("SANITY_REVALIDATE_SECRET", secret));
afterEach(() => {
  vi.unstubAllEnvs();
  revalidateTag.mockClear();
  sendToSheet.mockReset();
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

  describe("for a talent", () => {
    const talent = { _type: "talent", code: "TAL-001", paused: false };

    it("refreshes the exchange and reports the publication", async () => {
      expect((await POST(request(talent))).status).toBe(200);
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith("talent", { expire: 0 });
      expect(sendToSheet).toHaveBeenCalledExactlyOnceWith({ kind: "published", code: "TAL-001" }, expect.any(Number));
    }, 10_000);

    it("does not tell the author about a paused or removed offer", async () => {
      expect((await POST(request({ ...talent, paused: true }))).status).toBe(200);
      expect((await POST(request(talent, secret, "delete"))).status).toBe(200);
      expect(revalidateTag).toHaveBeenCalledTimes(2);
      expect(sendToSheet).not.toHaveBeenCalled();
    }, 10_000);

    it("answers with an error when the script fails, so Sanity calls again", async () => {
      vi.spyOn(console, "error").mockImplementation(() => {});
      sendToSheet.mockRejectedValue(new Error("timeout"));
      expect((await POST(request(talent))).status).toBe(502);
      expect(revalidateTag).toHaveBeenCalledOnce();
    }, 10_000);
  });
});
