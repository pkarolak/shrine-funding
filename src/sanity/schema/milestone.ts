import { defineArrayMember, defineField, defineType } from "sanity";

import { milestoneDate } from "@/lib/milestone";

import { requiredWhenDone } from "./rules";

const alt = defineField({
  name: "alt",
  title: "Co widać na zdjęciu",
  type: "string",
  description: "Jedno zdanie dla osób niewidomych, np. „Wylany fundament pod kapliczkę przy bramie cmentarza”.",
  validation: (rule) => rule.required().error("Opisz krótko, co widać na zdjęciu."),
});

const caption = defineField({ name: "caption", title: "Podpis pod zdjęciem", type: "string" });

export const milestone = defineType({
  name: "milestone",
  title: "Kamień milowy",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tytuł",
      type: "string",
      description: "Krótko i konkretnie, np. „Fundament gotowy”.",
      validation: (rule) => [rule.required().error("Dodaj tytuł."), rule.max(70).error("Tytuł może mieć do 70 znaków.")],
    }),
    defineField({
      name: "slug",
      title: "Adres strony",
      type: "slug",
      description: "Kliknij „Generuj”. Po publikacji lepiej nie zmieniać, bo stare linki przestaną działać.",
      options: { source: "title", maxLength: 70 },
      validation: (rule) => rule.required().error("Kliknij „Generuj”, aby utworzyć adres."),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      description: "Planowany widać tylko na osi etapów. Zrobiony dostaje własną stronę.",
      options: {
        list: [
          { value: "planned", title: "Planowany" },
          { value: "done", title: "Zrobiony" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "planned",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "date", title: "Data", type: "date", options: { dateFormat: "DD.MM.YYYY" }, validation: (rule) => rule.required().error("Wybierz datę.") }),
    defineField({
      name: "approximate",
      title: "Data przybliżona",
      type: "boolean",
      description: "Na stronie pojawi się sam miesiąc, np. „kwiecień 2027”.",
      initialValue: false,
    }),
    defineField({
      name: "onTimeline",
      title: "Pokaż na osi etapów",
      type: "boolean",
      description: "Wyłącz przy zwykłych wieściach, które nie są etapem budowy.",
      initialValue: true,
    }),
    defineField({
      name: "cover",
      title: "Zdjęcie główne",
      type: "image",
      description: "Najlepiej poziome. Zapytaj o zgodę osoby, które na nim widać.",
      options: { hotspot: true },
      fields: [alt],
      validation: (rule) => rule.custom(requiredWhenDone("Dodaj zdjęcie główne.")),
    }),
    defineField({
      name: "excerpt",
      title: "Zapowiedź",
      type: "text",
      rows: 3,
      description: "Jedno lub dwa zdania. Pokażą się na liście wpisów i w newsletterze.",
      validation: (rule) => [
        rule.custom(requiredWhenDone("Dodaj zapowiedź.")),
        rule.max(200).error("Zapowiedź może mieć do 200 znaków."),
      ],
    }),
    defineField({
      name: "body",
      title: "Treść",
      type: "array",
      description: "Pomocny układ: co zrobiliśmy, kto pomógł, co dalej.",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Akapit", value: "normal" },
            { title: "Śródtytuł", value: "h2" },
          ],
          lists: [
            { title: "Punkty", value: "bullet" },
            { title: "Numery", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Pogrubienie", value: "strong" },
              { title: "Kursywa", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Adres",
                    type: "url",
                    validation: (rule) => rule.required().uri({ scheme: ["https", "http", "mailto", "tel"] }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({ type: "image", title: "Zdjęcie", options: { hotspot: true }, fields: [alt, caption] }),
      ],
      validation: (rule) => rule.custom(requiredWhenDone("Dodaj treść wpisu.")),
    }),
    defineField({
      name: "gallery",
      title: "Galeria",
      type: "array",
      description: "Pozostałe zdjęcia z tego etapu.",
      options: { layout: "grid" },
      of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [alt, caption] })],
    }),
  ],
  orderings: [{ name: "date", title: "Data", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title", status: "status", date: "date", approximate: "approximate", media: "cover" },
    prepare: ({ title, status, date, approximate, media }) => ({
      title,
      subtitle: [status === "done" ? "Zrobiony" : "Planowany", date && milestoneDate({ date, approximate })].filter(Boolean).join(" · "),
      media,
    }),
  },
});
