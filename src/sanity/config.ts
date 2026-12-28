import { plPLLocale } from "@sanity/locale-pl-pl";
import { ChartNoAxesColumnIcon, HandHeartIcon, MilestoneIcon } from "lucide-react";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { dataset, projectId } from "./env";
import { campaign } from "./schema/campaign";
import { milestone } from "./schema/milestone";
import { talent } from "./schema/talent";

export default defineConfig({
  name: "kapliczka",
  title: "Kapliczka na Morasku",
  basePath: "/studio",
  projectId: projectId || "missing",
  dataset,
  schema: { types: [milestone, campaign, talent] },
  plugins: [
    structureTool({
      title: "Treści",
      structure: (S) =>
        S.list()
          .title("Treści")
          .items([
            S.documentTypeListItem("milestone").title("Kamienie milowe").icon(MilestoneIcon),
            S.listItem()
              .id("talent")
              .title("Talenty")
              .icon(HandHeartIcon)
              .child(
                S.documentTypeList("talent")
                  .title("Talenty")
                  .initialValueTemplates([])
                  .canHandleIntent((intent, params) => intent === "edit" && params.type === "talent"),
              ),
            S.listItem().id("campaign").title("Zbiórka").icon(ChartNoAxesColumnIcon).child(S.document().schemaType("campaign").documentId("campaign").title("Zbiórka")),
          ]),
    }),
    plPLLocale(),
  ],
  document: {
    // one campaign only; talents come from the site form, because the author's contact is in the sheet
    newDocumentOptions: (items) => items.filter((item) => item.templateId !== "campaign" && item.templateId !== "talent"),
    // no second copies, and the campaign cannot be deleted by accident
    actions: (actions, { schemaType }) => {
      if (schemaType === "campaign") return actions.filter(({ action }) => action !== "duplicate" && action !== "delete" && action !== "unpublish");
      return schemaType === "talent" ? actions.filter(({ action }) => action !== "duplicate") : actions;
    },
  },
});
