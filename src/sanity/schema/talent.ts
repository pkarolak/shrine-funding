import { defineField, defineType } from "sanity";

import { repeatLabels, talentCategories } from "@/lib/talent";

import { photoAlt } from "./photo-alt";

const line = (name: string, title: string, max: number, description?: string) =>
  defineField({
    name,
    title,
    type: "string",
    description,
    validation: (rule) => [rule.required().error("To pole jest potrzebne."), rule.max(max).error(`Najwyżej ${max} znaków.`)],
  });

/* created as a draft by the Google script (docs/zgloszenia); everything here may become public */
export const talent = defineType({
  name: "talent",
  title: "Talent",
  type: "document",
  fields: [
    defineField({
      name: "code",
      title: "Kod",
      type: "string",
      description: "Wpisywany w tytule przelewu. Kontakt do autora znajdziesz pod tym kodem w arkuszu, w zakładce „Talenty”.",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    line("title", "Talent", 80, "Krótko, co ktoś oferuje, np. „Koszenie trawnika”."),
    defineField({
      name: "category",
      title: "Kategoria",
      type: "string",
      options: { list: [...talentCategories] },
      validation: (rule) => rule.required().error("Wybierz kategorię."),
    }),
    defineField({
      name: "description",
      title: "Opis",
      type: "text",
      rows: 8,
      description: "Usuń stąd telefon, e-mail, adres i nazwisko, jeśli autor je wpisał. Ludzie kontaktują się przez formularz.",
      validation: (rule) => [rule.required().error("Dodaj opis."), rule.max(1500).error("Najwyżej 1500 znaków.")],
    }),
    defineField({
      name: "photo",
      title: "Zdjęcie",
      type: "image",
      description: "Zdjęcie od autora jest w załączniku maila i na Dysku. Plik wgrany tutaj od razu jest publiczny, więc najpierw go obejrzyj.",
      options: { hotspot: true },
      fields: [photoAlt],
    }),
    defineField({
      name: "suggested",
      title: "Sugerowany datek (zł)",
      type: "number",
      validation: (rule) => rule.required().integer().min(1).max(5000).error("Wpisz kwotę od 1 do 5000 zł."),
    }),
    line("unit", "Za co", 40, "Np. „za godzinę” albo „za blachę ciasta”."),
    defineField({
      name: "repeat",
      title: "Jak często",
      type: "string",
      options: { list: Object.entries(repeatLabels).map(([value, title]) => ({ value, title })), layout: "radio", direction: "horizontal" },
      validation: (rule) => rule.required(),
    }),
    line("area", "Gdzie", 60),
    line("author", "Podpis autora", 60, "Imię i pierwsza litera nazwiska. Pełnego nazwiska nie publikujemy."),
    defineField({
      name: "raised",
      title: "Zebrano dzięki talentowi (zł)",
      type: "number",
      description: "Suma wpłat z tym kodem w tytule. Puste nie pokaże się na stronie.",
      validation: (rule) => rule.integer().min(0).error("Wpisz kwotę w pełnych złotych."),
    }),
    defineField({
      name: "paused",
      title: "Wstrzymaj ofertę",
      type: "boolean",
      description: "Po publikacji oferta znika ze strony, ale zostaje w panelu.",
      initialValue: false,
    }),
  ],
  orderings: [{ name: "code", title: "Kod", by: [{ field: "code", direction: "desc" }] }],
  preview: {
    select: { title: "title", code: "code", author: "author", paused: "paused", media: "photo" },
    prepare: ({ title, code, author, paused, media }) => ({ title, subtitle: [code, author, paused && "Wstrzymany"].filter(Boolean).join(" · "), media }),
  },
});
