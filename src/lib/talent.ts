import type { CmsImage } from "@/lib/content";
import { emailError, isEmail, isPhone, multiline, phoneError, text } from "@/lib/form";

/* broad on purpose: the examples help the author choose, „Inne” catches the rest and the moderator can change it in the panel */
export const talentCategories = ["Dom i ogród", "Kuchnia", "Nauka i komputer", "Rękodzieło", "Uroczystości", "Pomoc na co dzień", "Inne"] as const;
export type TalentCategory = (typeof talentCategories)[number];

export const categoryExamples: Record<TalentCategory, string> = {
  "Dom i ogród": "koszenie trawnika, sprzątanie, drobne naprawy",
  Kuchnia: "ciasta, przetwory, obiad dla gości",
  "Nauka i komputer": "korepetycje, języki, pomoc z telefonem",
  Rękodzieło: "szycie, haft, ozdoby, renowacja",
  Uroczystości: "muzyka, zdjęcia, dekoracje",
  "Pomoc na co dzień": "zakupy, podwiezienie, spacer z psem",
  Inne: "wszystko, co nie pasuje wyżej",
};

export const repeatLabels = { once: "Jednorazowo", many: "Wielokrotnie" } as const;
export type Repeat = keyof typeof repeatLabels;

/* what the parish published in the panel; contact details exist only in the sheet */
export type Talent = {
  code: string;
  title: string;
  category: TalentCategory;
  author: string;
  area: string;
  suggested: number;
  unit: string;
  repeat: Repeat;
  description: string;
  raised: number;
  photo?: CmsImage;
};

/* „1 talent”, „3 talenty”, „5 talentów” */
export const talentCount = (n: number) => `${n} ${{ one: "talent", few: "talenty" }[new Intl.PluralRules("pl").select(n) as string] ?? "talentów"}`;

/* bump whenever the wording below changes; stored with every submission */
export const talentConsentVersion = "2026-12-28.1";

export const talentConsents = {
  adult: "Mam ukończone 18 lat. Jeśli zgłaszam talent dziecka, robię to jako rodzic lub opiekun i podaję swój kontakt.",
  data: "Wyrażam zgodę na przetwarzanie moich danych osobowych podanych w formularzu przez Parafię pw. Ścięcia św. Jana Chrzciciela w Poznaniu w celu prowadzenia giełdy talentów i kontaktu ze mną w jej sprawie.",
  publish:
    "Wyrażam zgodę na publikację na stronie opisu talentu, zdjęcia (jeśli je dodam), mojego imienia i pierwszej litery nazwiska. Mam prawa do zdjęcia i zgodę osób, które na nim widać.",
  share: "Wyrażam zgodę na przekazanie moich danych i wiadomości autorowi talentu oraz koordynatorowi giełdy w parafii, żeby umówić usługę.",
};

/* the browser shrinks the photo well below this; must stay under serverActions.bodySizeLimit in next.config.ts */
export const PHOTO_MAX_BYTES = 1_500_000;

export type FormState<Field extends string> =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fields?: Partial<Record<Field, string>> };

type Parsed<Data, Field extends string> = { data: Data } | { errors: Partial<Record<Field, string>> };

const consentError = "Ta zgoda jest potrzebna, żebyśmy mogli przyjąć zgłoszenie.";

export type TalentField =
  | "title" | "category" | "description" | "suggested" | "unit" | "repeat" | "area" | "photo"
  | "firstName" | "lastName" | "email" | "phone" | "adult" | "consentData" | "consentPublish";

export type TalentSubmission = {
  title: string;
  category: string;
  description: string;
  suggested: number;
  unit: string;
  repeat: string;
  area: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  adult: boolean;
  consentData: boolean;
  consentPublish: boolean;
};

export function parseTalent(form: FormData): Parsed<TalentSubmission, TalentField> {
  const data: TalentSubmission = {
    title: text(form.get("title"), 80),
    category: text(form.get("category"), 40),
    description: multiline(form.get("description"), 1500),
    suggested: Number(text(form.get("suggested"), 10).replace(/\s|zł/g, "")),
    unit: text(form.get("unit"), 40),
    repeat: text(form.get("repeat"), 10),
    area: text(form.get("area"), 60),
    firstName: text(form.get("firstName"), 60),
    lastName: text(form.get("lastName"), 80),
    email: text(form.get("email"), 120).toLowerCase(),
    phone: text(form.get("phone"), 20),
    adult: form.get("adult") === "on",
    consentData: form.get("consentData") === "on",
    consentPublish: form.get("consentPublish") === "on",
  };

  /* in the order of the form: the first one gets focus */
  const errors: Partial<Record<TalentField, string>> = {};
  if (data.title.length < 5) errors.title = "Napisz w kilku słowach, co oferujesz.";
  if (!talentCategories.some((c) => c === data.category)) errors.category = "Wybierz kategorię.";
  if (data.description.length < 20) errors.description = "Opisz talent w jednym lub dwóch zdaniach.";
  if (!Number.isInteger(data.suggested) || data.suggested < 1 || data.suggested > 5000) errors.suggested = "Podaj kwotę od 1 do 5000 zł.";
  if (!data.unit) errors.unit = "Napisz, za co jest datek, np. za godzinę.";
  if (!Object.hasOwn(repeatLabels, data.repeat)) errors.repeat = "Wybierz, jak często możesz pomóc.";
  if (!data.area) errors.area = "Napisz, gdzie możesz pomóc.";
  if (!data.firstName) errors.firstName = "Podaj imię.";
  if (!data.lastName) errors.lastName = "Podaj nazwisko.";
  if (!isEmail(data.email)) errors.email = emailError;
  if (data.phone && !isPhone(data.phone)) errors.phone = phoneError;
  if (!data.adult) errors.adult = "Talent może zgłosić tylko osoba pełnoletnia.";
  if (!data.consentData) errors.consentData = consentError;
  if (!data.consentPublish) errors.consentPublish = consentError;

  return Object.keys(errors).length ? { errors } : { data };
}

export type InquiryField = "name" | "email" | "phone" | "message" | "consentShare";
export type Inquiry = { name: string; email: string; phone: string; message: string; consentShare: boolean };

export function parseInquiry(form: FormData): Parsed<Inquiry, InquiryField> {
  const data: Inquiry = {
    name: text(form.get("name"), 60),
    email: text(form.get("email"), 120).toLowerCase(),
    phone: text(form.get("phone"), 20),
    message: multiline(form.get("message"), 1000),
    consentShare: form.get("consentShare") === "on",
  };

  const errors: Partial<Record<InquiryField, string>> = {};
  if (!data.name) errors.name = "Podaj imię.";
  if (!isEmail(data.email)) errors.email = emailError;
  if (data.phone && !isPhone(data.phone)) errors.phone = phoneError;
  if (data.message.length < 5) errors.message = "Napisz, czego potrzebujesz i kiedy.";
  if (!data.consentShare) errors.consentShare = "Bez tej zgody nie przekażemy wiadomości autorowi.";

  return Object.keys(errors).length ? { errors } : { data };
}

/* base64 for the script, undefined without a photo; the browser always sends a JPEG */
export async function readPhoto(entry: FormDataEntryValue | null): Promise<{ photo?: string } | { error: string }> {
  if (!(entry instanceof File) || entry.size === 0) return {};
  if (entry.size > PHOTO_MAX_BYTES) return { error: "Zdjęcie jest za duże. Wybierz inne." };
  const bytes = Buffer.from(await entry.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return { error: "Nie udało się odczytać zdjęcia. Wybierz plik JPG albo PNG." };
  return { photo: bytes.toString("base64") };
}
