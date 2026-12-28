import type { MetadataRoute } from "next";

import { getPosts } from "@/lib/content";
import { isLaunchMode, siteUrl } from "@/lib/site";

const launchPaths = ["/", "/prywatnosc"];
const sitePaths = ["/", "/gietrzwald", "/wplac", "/talenty", "/postepy", "/dolacz", "/prywatnosc"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = isLaunchMode() ? launchPaths : [...sitePaths, ...(await getPosts()).map((p) => `/postepy/${p.slug}`)];
  return paths.map((path) => ({ url: path === "/" ? siteUrl : `${siteUrl}${path}` }));
}
