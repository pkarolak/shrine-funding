import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

import { sendToSheet } from "@/lib/sheet";

const types = ["milestone", "campaign", "talent"];

/* called by Sanity after every publish; docs/panel/README.md describes the webhook */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "not configured" }, { status: 401 });

  const { isValidSignature, body } = await parseBody<{ _type?: string; code?: string; paused?: boolean }>(request, secret, true);
  if (!isValidSignature) return Response.json({ error: "invalid signature" }, { status: 401 });
  if (!body?._type || !types.includes(body._type)) return Response.json({ error: "unknown type" }, { status: 400 });

  revalidateTag(body._type, { expire: 0 });

  /* the script e-mails the author once per talent; on an error status Sanity calls again later */
  const published = body._type === "talent" && body.code && !body.paused && request.headers.get("sanity-operation") !== "delete";
  if (published) {
    try {
      await sendToSheet({ kind: "published", code: body.code }, 25_000);
    } catch (err) {
      console.error("[sanity] telling the author failed:", err instanceof Error ? err.message : err);
      return Response.json({ error: "author not notified" }, { status: 502 });
    }
  }
  return Response.json({ revalidated: body._type });
}
