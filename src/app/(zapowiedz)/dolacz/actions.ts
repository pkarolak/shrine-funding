"use server";

import { isBot, sendToSheet } from "@/lib/sheet";
import { consentVersion, controller, parseSignup, type SignupState } from "@/lib/signup";

export async function submitSignup(_prev: SignupState, form: FormData): Promise<SignupState> {
  if (isBot(form)) return { status: "success", firstName: "" };

  const parsed = parseSignup(form);
  if ("errors" in parsed) {
    return { status: "error", message: "Popraw zaznaczone pola.", fields: parsed.errors };
  }
  const { data } = parsed;

  try {
    await sendToSheet({ consentVersion, ...data });
  } catch (err) {
    console.error("[signup] storing submission failed:", err instanceof Error ? err.message : err);
    return {
      status: "error",
      message: `Nie udało się zapisać zgłoszenia. Spróbuj ponownie za chwilę albo napisz na ${controller.email}.`,
    };
  }

  return { status: "success", firstName: data.firstName };
}
