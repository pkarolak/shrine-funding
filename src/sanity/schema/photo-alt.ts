import { defineField } from "sanity";

export const photoAlt = defineField({
  name: "alt",
  title: "Co widać na zdjęciu",
  type: "string",
  description: "Jedno zdanie dla osób niewidomych: kto lub co jest na zdjęciu i gdzie.",
  validation: (rule) => rule.required().error("Opisz krótko, co widać na zdjęciu."),
});
