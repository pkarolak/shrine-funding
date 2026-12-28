import { createHmac, timingSafeEqual } from "node:crypto";

/* password preview of the full site while SITE_MODE=zapowiedz; off without PREVIEW_PASSWORD */
export const PREVIEW_COOKIE = "podglad";
export const PREVIEW_DAYS = 30;

const password = () => process.env.PREVIEW_PASSWORD ?? "";
const sign = (text: string, key: string) => createHmac("sha256", key).update(text).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const isPreviewEnabled = () => password() !== "";

/* comparing digests keeps the check constant-time for any input length */
export const isPasswordCorrect = (input: unknown) =>
  isPreviewEnabled() && typeof input === "string" && same(sign(input, "podglad"), sign(password(), "podglad"));

/* "<expiry>.<signature>", signed with the password, so changing it ends every open preview */
export function createToken(now = Date.now()) {
  const expires = String(now + PREVIEW_DAYS * 86_400_000);
  return `${expires}.${sign(expires, password())}`;
}

export function isTokenValid(token: string | undefined, now = Date.now()) {
  if (!isPreviewEnabled() || !token) return false;
  const [expires, signature = ""] = token.split(".");
  return /^[0-9a-f]{64}$/.test(signature) && same(signature, sign(expires, password())) && Number(expires) > now;
}
