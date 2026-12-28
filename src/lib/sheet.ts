const MIN_FILL_MS = 3_000;

/* bots fill the hidden field or submit instantly; callers pretend success so they don't retry.
   startedAt is only sent by the JS form, so its absence alone isn't suspicious */
export function isBot(form: FormData) {
  const startedAt = Number(form.get("startedAt"));
  return !!form.get("website") || (!!startedAt && Date.now() - startedAt < MIN_FILL_MS);
}

/* hands data to the parish Google script (docs/zgloszenia); throws unless the script confirms */
export async function sendToSheet(data: { kind?: "talent" | "inquiry" | "published" } & Record<string, unknown>, timeoutMs = 10_000) {
  const url = process.env.SIGNUP_WEBHOOK_URL;
  const secret = process.env.SIGNUP_WEBHOOK_SECRET;
  if (!url || !secret) {
    if (process.env.NODE_ENV === "production") throw new Error("SIGNUP_WEBHOOK_URL or SIGNUP_WEBHOOK_SECRET missing");
    console.info("[sheet] SIGNUP_WEBHOOK_URL not set, not stored:", { ...data, photo: data.photo ? "…" : undefined });
    return;
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, submittedAt: new Date().toISOString(), ...data }),
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(timeoutMs),
  });
  const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !body?.ok) throw new Error(body?.error ?? `HTTP ${res.status}`);
}
