import { plPLLocale } from "@sanity/locale-pl-pl";
import { ChartNoAxesColumnIcon, MilestoneIcon } from "lucide-react";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { dataset, projectId } from "./env";
import { campaign } from "./schema/campaign";
import { milestone } from "./schema/milestone";

export default defineConfig({
  name: "kapliczka",
  title: "Kapliczka na Morasku",
  basePath: "/studio",
  projectId: projectId || "missing",
  dataset,
  schema: { types: [milestone, campaign] },
  plugins: [
    structureTool({
      title: "Treści",
      structure: (S) =>
        S.list()
          .title("Treści")
          .items([
            S.documentTypeListItem("milestone").title("Kamienie milowe").icon(MilestoneIcon),
            S.listItem().id("campaign").title("Zbiórka").icon(ChartNoAxesColumnIcon).child(S.document().schemaType("campaign").documentId("campaign").title("Zbiórka")),
          ]),
    }),
    plPLLocale(),
  ],
  document: {
    // there is one campaign: no second copy, no deleting it by accident
    newDocumentOptions: (items) => items.filter((item) => item.templateId !== "campaign"),
    actions: (actions, { schemaType }) =>
      schemaType === "campaign" ? actions.filter(({ action }) => action !== "duplicate" && action !== "delete" && action !== "unpublish") : actions,
  },
});
