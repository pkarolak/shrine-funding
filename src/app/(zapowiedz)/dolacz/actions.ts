"use server";

import { consentVersion, controller, parseSignup, type SignupState } from "@/lib/signup";

const MIN_FILL_MS = 3_000;

export async function submitSignup(_prev: SignupState, form: FormData): Promise<SignupState> {
  // bots fill the hidden field or submit instantly; pretend success so they don't retry.
  // startedAt is only sent by the JS form, so its absence alone isn't suspicious
  const startedAt = Number(form.get("startedAt"));
  if (form.get("website") || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "success", firstName: "" };
  }

  const parsed = parseSignup(form);
  if ("errors" in parsed) {
    return { status: "error", message: "Popraw zaznaczone pola.", fields: parsed.errors };
  }
  const { data } = parsed;

  const url = process.env.SIGNUP_WEBHOOK_URL;
  const secret = process.env.SIGNUP_WEBHOOK_SECRET;
  if (!url || !secret) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[signup] SIGNUP_WEBHOOK_URL not set, submission not stored:", data);
      return { status: "success", firstName: data.firstName };
    }
    console.error("[signup] SIGNUP_WEBHOOK_URL or SIGNUP_WEBHOOK_SECRET missing");
    return unavailable();
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, consentVersion, submittedAt: new Date().toISOString(), ...data }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !body?.ok) throw new Error(body?.error ?? `HTTP ${res.status}`);
  } catch (err) {
    console.error("[signup] storing submission failed:", err instanceof Error ? err.message : err);
    return unavailable();
  }

  return { status: "success", firstName: data.firstName };
}

function unavailable(): SignupState {
  return {
    status: "error",
    message: `Nie udało się zapisać zgłoszenia. Spróbuj ponownie za chwilę albo napisz na ${controller.email}.`,
  };
}
