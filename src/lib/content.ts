import { cacheLife, cacheTag } from "next/cache";
import type { PortableTextBlock } from "next-sanity";
import type { SanityImageObject } from "next-sanity/image";

import { published, type Milestone } from "@/lib/milestone";
import { client } from "@/sanity/client";

export type CmsImage = SanityImageObject & { alt: string; caption?: string };
export type MilestoneCard = Milestone & { excerpt?: string; cover?: CmsImage };
export type Post = MilestoneCard & { excerpt: string; cover: CmsImage; body: PortableTextBlock[]; gallery: CmsImage[] };
export type Campaign = { goal: number; raised: number; asOf: string; budget: { label: string; amount: number }[] };

const cardFields = `"slug": slug.current, title, status, date, "approximate": approximate == true, "onTimeline": onTimeline != false, excerpt, cover`;

export async function getMilestones(): Promise<MilestoneCard[]> {
  return client ? fetchMilestones() : [];
}

export async function getPosts() {
  return published(await getMilestones());
}

export async function getPost(slug: string): Promise<Post | null> {
  return client ? fetchPost(slug) : null;
}

export async function getCampaign(): Promise<Campaign | null> {
  return client ? fetchCampaign() : null;
}

async function fetchMilestones() {
  "use cache";
  cacheLife("hours");
  cacheTag("milestone");
  return client!.fetch<MilestoneCard[]>(`*[_type == "milestone" && defined(slug.current) && defined(date)]{ ${cardFields} }`);
}

async function fetchPost(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("milestone");
  return client!.fetch<Post | null>(
    `*[_type == "milestone" && status == "done" && slug.current == $slug][0]{ ${cardFields}, "body": coalesce(body, []), "gallery": coalesce(gallery, []) }`,
    { slug },
  );
}

async function fetchCampaign() {
  "use cache";
  cacheLife("hours");
  cacheTag("campaign");
  return client!.fetch<Campaign | null>(`*[_id == "campaign"][0]{ goal, raised, asOf, "budget": coalesce(budget[]{ label, amount }, []) }`);
}
