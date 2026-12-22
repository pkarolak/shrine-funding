import type { MetadataRoute } from "next";

import { isLaunchMode, siteUrl } from "@/lib/site";

const launchPaths = ["/", "/prywatnosc"];
const sitePaths = ["/", "/gietrzwald", "/wplac", "/talenty", "/postepy", "/dolacz", "/prywatnosc"];

export default function sitemap(): MetadataRoute.Sitemap {
  return (isLaunchMode() ? launchPaths : sitePaths).map((path) => ({ url: path === "/" ? siteUrl : `${siteUrl}${path}` }));
}
