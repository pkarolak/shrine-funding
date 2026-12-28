import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "./env";

/* no token: the site can read published documents only, never drafts */
export const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" }) : null;
