"use server";

import { getTalent } from "@/lib/content";
import { isBot, sendToSheet } from "@/lib/sheet";
import { controller } from "@/lib/signup";
import { parseInquiry, parseTalent, readPhoto, talentConsentVersion, type FormState, type InquiryField, type TalentField } from "@/lib/talent";

/* the script also stores the photo, creates the draft and sends e-mails; giving up early would make people submit twice */
const TIMEOUT_MS = 55_000;

const invalid = <Field extends string>(fields: Partial<Record<Field, string>>): FormState<Field> => ({ status: "error", message: "Popraw zaznaczone pola.", fields });

export async function submitTalent(_prev: FormState<TalentField>, form: FormData): Promise<FormState<TalentField>> {
  if (isBot(form)) return { status: "success" };

  const parsed = parseTalent(form);
  if ("errors" in parsed) return invalid(parsed.errors);
  const photo = await readPhoto(form.get("photo"));
  if ("error" in photo) return invalid<TalentField>({ photo: photo.error });

  try {
    await sendToSheet({ kind: "talent", consentVersion: talentConsentVersion, ...parsed.data, ...photo }, TIMEOUT_MS);
  } catch (err) {
    console.error("[talent] storing submission failed:", err instanceof Error ? err.message : err);
    return { status: "error", message: `Nie udało się wysłać zgłoszenia. Spróbuj ponownie za chwilę albo napisz na ${controller.email}.` };
  }
  return { status: "success" };
}

export async function submitInquiry(code: string, _prev: FormState<InquiryField>, form: FormData): Promise<FormState<InquiryField>> {
  if (isBot(form)) return { status: "success" };

  const parsed = parseInquiry(form);
  if ("errors" in parsed) return invalid(parsed.errors);

  try {
    const talent = await getTalent(code);
    if (!talent) return { status: "error", message: "Ta oferta jest już niedostępna. Zajrzyj do giełdy, może ktoś inny oferuje coś podobnego." };
    await sendToSheet({ kind: "inquiry", consentVersion: talentConsentVersion, code: talent.code, title: talent.title, suggested: talent.suggested, ...parsed.data }, TIMEOUT_MS);
  } catch (err) {
    console.error("[inquiry] storing submission failed:", err instanceof Error ? err.message : err);
    return { status: "error", message: `Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo napisz na ${controller.email}.` };
  }
  return { status: "success" };
}
