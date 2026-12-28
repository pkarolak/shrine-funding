/* cleaning shared by every form that ends up in the parish sheet */
export const text = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "").replace(/\s+/g, " ").trim().slice(0, max);

/* keeps line breaks, collapses only runs of spaces */
export const multiline = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "")
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isPhone = (v: string) => /^\+?[\d\s-]{9,16}$/.test(v);

export const emailError = "Podaj poprawny adres e-mail.";
export const phoneError = "Podaj numer w formacie np. 600 123 456.";
