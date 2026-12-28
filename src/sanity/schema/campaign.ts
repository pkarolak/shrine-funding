import { defineArrayMember, defineField, defineType } from "sanity";

const amount = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: "number",
    description,
    validation: (rule) => rule.required().integer().min(name === "goal" ? 1 : 0).error("Wpisz kwotę w pełnych złotych."),
  });

export const campaign = defineType({
  name: "campaign",
  title: "Zbiórka",
  type: "document",
  fields: [
    amount("goal", "Cel (zł)"),
    amount("raised", "Zebrano (zł)", "Suma wpłat na konto parafii i z tacy."),
    defineField({
      name: "asOf",
      title: "Stan na dzień",
      type: "date",
      options: { dateFormat: "DD.MM.YYYY" },
      validation: (rule) => rule.required().error("Wybierz dzień, na który podajesz kwotę."),
    }),
    defineField({
      name: "budget",
      title: "Na co zbieramy",
      type: "array",
      description: "Lista kosztów. Pusta nie pokaże się na stronie.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", title: "Nazwa", type: "string", validation: (rule) => rule.required() }),
            amount("amount", "Kwota (zł)"),
          ],
          preview: { select: { title: "label", amount: "amount" }, prepare: ({ title, amount: value }) => ({ title, subtitle: `${value ?? 0} zł` }) },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Zbiórka" }) },
});
