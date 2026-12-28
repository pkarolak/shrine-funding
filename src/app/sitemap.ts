import type { MetadataRoute } from "next";

import { getPosts, getTalents } from "@/lib/content";
import { isLaunchMode, siteUrl } from "@/lib/site";

const launchPaths = ["/", "/prywatnosc"];
const sitePaths = ["/", "/gietrzwald", "/wplac", "/talenty", "/talenty/dodaj", "/postepy", "/dolacz", "/prywatnosc"];

async function fullSitePaths() {
  const [posts, talents] = await Promise.all([getPosts(), getTalents()]);
  return [...sitePaths, ...posts.map((p) => `/postepy/${p.slug}`), ...talents.map((t) => `/talenty/${t.code}`)];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (isLaunchMode() ? launchPaths : await fullSitePaths()).map((path) => ({ url: path === "/" ? siteUrl : `${siteUrl}${path}` }));
}
