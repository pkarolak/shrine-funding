const isEmpty = (value: unknown) =>
  value == null ||
  (typeof value === "string" && !value.trim()) ||
  (Array.isArray(value) ? value.length === 0 : typeof value === "object" && !("asset" in value && value.asset));

/* planned milestones need only a title and a date; the full entry is required once the work is done */
export const requiredWhenDone = (message: string) => (value: unknown, context: { document?: Record<string, unknown> }) =>
  context.document?.status === "done" && isEmpty(value) ? message : true;
