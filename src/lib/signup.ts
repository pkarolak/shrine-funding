export const controller = {
  name: "Parafia Rzymskokatolicka pw. Ścięcia św. Jana Chrzciciela w Poznaniu",
  address: "ul. Sióstr Misjonarek 8, 61-680 Poznań",
  email: "kontakt@kapliczkamorasko.pl",
  phone: "697 002 333",
};

/* bump whenever the consent wording or the privacy notice changes; stored with every submission */
export const consentVersion = "2026-12-21.4";

export const consents = {
  data: "Wyrażam zgodę na przetwarzanie moich danych osobowych podanych w formularzu przez Parafię pw. Ścięcia św. Jana Chrzciciela w Poznaniu w celu organizacji budowy kapliczki Matki Bożej Gietrzwałdzkiej i obsługi mojego zgłoszenia.",
  contact:
    "Wyrażam zgodę na kontakt ze mną przez e-mail lub telefon (jeśli go podam) w sprawie zadeklarowanej pomocy, w tym na przesyłanie wiadomości o postępach, jeśli zapiszę się na nie w formularzu.",
};

export const buildTasks = [
  { id: "fundamenty", label: "Kopanie i wylewanie fundamentów" },
  { id: "murowanie", label: "Murowanie postumentu z cegły" },
  { id: "elektryka", label: "Podłączenie elektryki" },
  { id: "inne", label: "Gdzie będzie trzeba" },
] as const;

export type SignupState =
  | { status: "idle" }
  | { status: "success"; firstName: string }
  | { status: "error"; message: string; fields?: Partial<Record<SignupField, string>> };

export type SignupField = "firstName" | "lastName" | "email" | "phone" | "help" | "consentData" | "consentContact";

export type Signup = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  build: boolean;
  buildTasks: string[];
  talents: boolean;
  talent: string;
  newsletter: boolean;
  financial: boolean;
  message: string;
  consentData: boolean;
  consentContact: boolean;
};

const text = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "").replace(/\s+/g, " ").trim().slice(0, max);

/* message keeps line breaks, collapses only runs of spaces */
const multiline = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "")
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);

export function parseSignup(form: FormData): { data: Signup } | { errors: Partial<Record<SignupField, string>> } {
  const data: Signup = {
    firstName: text(form.get("firstName"), 60),
    lastName: text(form.get("lastName"), 80),
    email: text(form.get("email"), 120).toLowerCase(),
    phone: text(form.get("phone"), 20),
    build: form.get("build") === "on",
    buildTasks: form
      .getAll("buildTask")
      .filter((v): v is string => typeof v === "string" && buildTasks.some((t) => t.id === v)),
    talents: form.get("talents") === "on",
    talent: text(form.get("talent"), 300),
    newsletter: form.get("newsletter") === "on",
    financial: form.get("financial") === "on",
    message: multiline(form.get("message"), 2000),
    consentData: form.get("consentData") === "on",
    consentContact: form.get("consentContact") === "on",
  };
  if (!data.build) data.buildTasks = [];
  if (!data.talents) data.talent = "";

  const errors: Partial<Record<SignupField, string>> = {};
  if (!data.firstName) errors.firstName = "Podaj imię.";
  if (!data.lastName) errors.lastName = "Podaj nazwisko.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "Podaj poprawny adres e-mail.";
  if (data.phone && !/^\+?[\d\s-]{9,16}$/.test(data.phone)) errors.phone = "Podaj numer w formacie np. 600 123 456.";
  if (!data.build && !data.talents && !data.newsletter && !data.financial)
    errors.help = "Zaznacz przynajmniej jedną formę pomocy.";
  if (!data.consentData) errors.consentData = "Ta zgoda jest potrzebna, żebyśmy mogli zapisać zgłoszenie.";
  if (!data.consentContact) errors.consentContact = "Ta zgoda jest potrzebna, żebyśmy mogli się z Tobą skontaktować.";

  return Object.keys(errors).length ? { errors } : { data };
}
