import { cacheLife, cacheTag } from "next/cache";
import type { PortableTextBlock } from "next-sanity";
import type { SanityImageObject } from "next-sanity/image";

import { published, type Milestone } from "@/lib/milestone";
import { talentCategories, type Talent } from "@/lib/talent";
import { client } from "@/sanity/client";

export type CmsImage = SanityImageObject & { alt: string; caption?: string };
export type MilestoneCard = Milestone & { excerpt?: string; cover?: CmsImage };
export type Post = MilestoneCard & { excerpt: string; cover: CmsImage; body: PortableTextBlock[]; gallery: CmsImage[] };
export type Campaign = { goal: number; raised: number; asOf: string; budget: { label: string; amount: number }[] };

/* the panel asks for these fields, but one incomplete document must never take a page down */
const complete = `defined(slug.current) && defined(date) && (status != "done" || defined(cover.asset))`;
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

export async function getTalents(): Promise<Talent[]> {
  return client ? fetchTalents() : [];
}

export async function getTalent(code: string): Promise<Talent | null> {
  return (await getTalents()).find((t) => t.code === code) ?? null;
}

async function fetchMilestones() {
  "use cache";
  cacheLife("hours");
  cacheTag("milestone");
  return client!.fetch<MilestoneCard[]>(`*[_type == "milestone" && ${complete}]{ ${cardFields} }`);
}

async function fetchPost(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("milestone");
  return client!.fetch<Post | null>(
    `*[_type == "milestone" && status == "done" && slug.current == $slug && ${complete}][0]{ ${cardFields}, "body": coalesce(body, []), "gallery": coalesce(gallery[defined(asset)], []) }`,
    { slug },
  );
}

async function fetchCampaign() {
  "use cache";
  cacheLife("hours");
  cacheTag("campaign");
  return client!.fetch<Campaign | null>(`*[_id == "campaign" && goal > 0 && defined(raised) && defined(asOf)][0]{ goal, raised, asOf, "budget": coalesce(budget[]{ label, amount }, []) }`);
}

/* paused offers disappear from the whole site; the newest come first */
async function fetchTalents() {
  "use cache";
  cacheLife("hours");
  cacheTag("talent");
  return client!.fetch<Talent[]>(
    `*[_type == "talent" && paused != true && defined(code) && defined(title) && category in $categories && defined(description) && suggested > 0 && defined(unit) && defined(area) && defined(author)] | order(_createdAt desc) {
      code, title, category, author, area, suggested, unit, "repeat": coalesce(repeat, "many"), description, "raised": coalesce(raised, 0), "photo": select(defined(photo.asset) => photo)
    }`,
    { categories: talentCategories },
  );
}
