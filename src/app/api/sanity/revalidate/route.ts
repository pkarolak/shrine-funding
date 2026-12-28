import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

const types = ["milestone", "campaign"];

/* called by Sanity after every publish; docs/panel/README.md describes the webhook */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "not configured" }, { status: 401 });

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret, true);
  if (!isValidSignature) return Response.json({ error: "invalid signature" }, { status: 401 });
  if (!body?._type || !types.includes(body._type)) return Response.json({ error: "unknown type" }, { status: 400 });

  revalidateTag(body._type, { expire: 0 });
  return Response.json({ revalidated: body._type });
}
