import type { Metadata } from "next";
import { metadata as studioMetadata } from "next-sanity/studio";

import { projectId } from "@/sanity/env";

import { Studio } from "./studio";

export { viewport } from "next-sanity/studio";

export const metadata: Metadata = { ...studioMetadata, title: "Panel parafii" };

export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  if (!projectId) return <p className="p-10 text-center">Panel nie jest jeszcze połączony z Sanity (docs/panel/README.md).</p>;
  return <Studio />;
}
