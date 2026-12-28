import { describe, expect, it } from "vitest";

import { milestoneDate, progress, published, timeline, type Milestone } from "./milestone";

const m = (slug: string, date: string, extra: Partial<Milestone> = {}): Milestone => ({
  slug,
  title: slug,
  status: "done",
  date,
  approximate: false,
  onTimeline: true,
  ...extra,
});

const all = [
  m("figura", "2027-03-10", { status: "planned" }),
  m("pomysl", "2026-09-12"),
  m("koleda", "2027-01-05", { onTimeline: false }),
  m("start", "2026-11-08"),
];

describe("timeline", () => {
  it("shows planned and done milestones, oldest first, without ordinary news", () => {
    expect(timeline(all).map((x) => x.slug)).toEqual(["pomysl", "start", "figura"]);
  });
});

describe("published", () => {
  it("lists done entries newest first, including those off the timeline", () => {
    expect(published(all).map((x) => x.slug)).toEqual(["koleda", "start", "pomysl"]);
  });
});

describe("milestoneDate", () => {
  it("shows the full day", () => expect(milestoneDate(m("a", "2027-05-09"))).toBe("9 maja 2027"));
  it("shows only the month when the date is approximate", () => {
    expect(milestoneDate(m("a", "2027-04-01", { approximate: true }))).toBe("kwiecień 2027");
  });
});

describe("progress", () => {
  it("computes the percentage and the missing amount", () => {
    expect(progress({ goal: 40_000, raised: 10_000 })).toEqual({ percent: 25, missing: 30_000 });
  });
  it("stops at 100% above the goal", () => {
    expect(progress({ goal: 40_000, raised: 50_000 })).toEqual({ percent: 100, missing: 0 });
  });
});
