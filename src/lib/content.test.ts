import { describe, expect, it } from "vitest";

import { getCampaign, getMilestones, getPost, getPosts, getTalent, getTalents } from "./content";

/* no NEXT_PUBLIC_SANITY_PROJECT_ID in tests: the landing must build without Sanity */
describe("content without a Sanity project", () => {
  it("is empty", async () => {
    expect(await getMilestones()).toEqual([]);
    expect(await getPosts()).toEqual([]);
    expect(await getPost("start")).toBeNull();
    expect(await getCampaign()).toBeNull();
    expect(await getTalents()).toEqual([]);
    expect(await getTalent("TAL-001")).toBeNull();
  });
});
