import { describe, expect, it } from "vitest";

import { requiredWhenDone } from "./rules";

const check = requiredWhenDone("Dodaj zapowiedź.");
const done = { document: { status: "done" } };

describe("requiredWhenDone", () => {
  it("rejects missing values once the milestone is done", () => {
    for (const empty of [undefined, "", "  ", [], { alt: "bez pliku" }]) expect(check(empty, done)).toBe("Dodaj zapowiedź.");
  });
  it("accepts filled values", () => {
    for (const value of ["Fundament stoi.", [{}], { asset: { _ref: "image-1" } }]) expect(check(value, done)).toBe(true);
  });
  it("lets planned milestones stay short", () => expect(check(undefined, { document: { status: "planned" } })).toBe(true));
});
