export type Milestone = {
  slug: string;
  title: string;
  status: "planned" | "done";
  /** ISO day; with `approximate` only the month counts */
  date: string;
  approximate: boolean;
  onTimeline: boolean;
};

export const timeline = <T extends Milestone>(all: T[]) =>
  all.filter((m) => m.onTimeline).toSorted((a, b) => a.date.localeCompare(b.date));

export const published = <T extends Milestone>(all: T[]) =>
  all.filter((m) => m.status === "done").toSorted((a, b) => b.date.localeCompare(a.date));

export const milestoneDate = ({ date, approximate }: Pick<Milestone, "date" | "approximate">) =>
  new Intl.DateTimeFormat("pl-PL", { day: approximate ? undefined : "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));

export const progress = ({ goal, raised }: { goal: number; raised: number }) => ({
  percent: Math.min(100, (raised / goal) * 100),
  missing: Math.max(0, goal - raised),
});
