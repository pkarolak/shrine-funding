import { describe, expect, it } from "vitest";

import { parseSignup } from "./signup";

const form = (fields: Record<string, string | string[] | undefined>) => {
  const f = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined) continue;
    for (const v of [value].flat()) f.append(key, v);
  }
  return f;
};

const valid = { firstName: " Anna ", lastName: "Nowak", email: "Anna.Nowak@Example.PL", newsletter: "on", consentData: "on", consentContact: "on" };

describe("parseSignup", () => {
  it("normalises a valid submission", () => {
    const result = parseSignup(form(valid));
    expect(result).toEqual({ data: expect.objectContaining({ firstName: "Anna", email: "anna.nowak@example.pl", newsletter: true, financial: false, build: false }) });
  });

  it("requires at least one way to help", () => {
    const result = parseSignup(form({ ...valid, newsletter: undefined }));
    expect("errors" in result && result.errors.help).toBe("Zaznacz przynajmniej jedną formę pomocy.");
  });

  it("accepts financial help on its own", () => {
    const result = parseSignup(form({ ...valid, newsletter: undefined, financial: "on" }));
    expect("data" in result && result.data.financial).toBe(true);
  });

  it("keeps only known build tasks, and only when build help is checked", () => {
    const withBuild = parseSignup(form({ ...valid, build: "on", buildTask: ["murowanie", "hakowanie"] }));
    expect("data" in withBuild && withBuild.data.buildTasks).toEqual(["murowanie"]);
    const withoutBuild = parseSignup(form({ ...valid, buildTask: ["murowanie"] }));
    expect("data" in withoutBuild && withoutBuild.data.buildTasks).toEqual([]);
  });

  it("keeps line breaks in the message but collapses spaces and blank runs", () => {
    const result = parseSignup(form({ ...valid, message: "  Dzień   dobry\r\n\r\n\r\n\r\nmogę w soboty  " }));
    expect("data" in result && result.data.message).toBe("Dzień dobry\n\nmogę w soboty");
  });

  it("rejects a bad e-mail and phone", () => {
    const result = parseSignup(form({ ...valid, email: "anna@", phone: "12" }));
    expect("errors" in result && Object.keys(result.errors).sort()).toEqual(["email", "phone"]);
  });

  it("requires both consents", () => {
    const result = parseSignup(form({ ...valid, consentData: undefined, consentContact: undefined }));
    expect("errors" in result && Object.keys(result.errors).sort()).toEqual(["consentContact", "consentData"]);
  });
});
