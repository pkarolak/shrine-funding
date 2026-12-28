import { describe, expect, it } from "vitest";

import { parseInquiry, parseTalent, PHOTO_MAX_BYTES, readPhoto, talentCount } from "./talent";

const form = (fields: Record<string, string>) => {
  const f = new FormData();
  for (const [key, value] of Object.entries(fields)) f.append(key, value);
  return f;
};
const talent = {
  title: "Koszenie trawnika",
  category: "Dom i ogród",
  description: "Skoszę trawnik w sobotę.\r\n\r\n\r\nMam własną kosiarkę.",
  suggested: "80",
  unit: "za trawnik",
  repeat: "many",
  area: "Morasko i okolice",
  firstName: " Anna ",
  lastName: "Kowalska",
  email: "Anna@Example.pl",
  phone: "",
  adult: "on",
  consentData: "on",
  consentPublish: "on",
};
const inquiry = { name: "Piotr", email: "piotr@example.pl", phone: "600 123 456", message: "Czy pasuje sobota?", consentShare: "on" };

describe("parseTalent", () => {
  it("cleans a complete submission", () => {
    expect(parseTalent(form(talent))).toMatchObject({
      data: { suggested: 80, firstName: "Anna", email: "anna@example.pl", description: "Skoszę trawnik w sobotę.\n\nMam własną kosiarkę.", adult: true },
    });
  });

  it("accepts an amount written with the currency", () => {
    expect(parseTalent(form({ ...talent, suggested: "1 200 zł" }))).toMatchObject({ data: { suggested: 1200 } });
  });

  it.each([
    ["title", "Ok"],
    ["category", "Hazard"],
    ["description", "Krótko"],
    ["suggested", ""],
    ["suggested", "0"],
    ["suggested", "12,50"],
    ["suggested", "5001"],
    ["unit", " "],
    ["repeat", "toString"],
    ["area", ""],
    ["firstName", ""],
    ["lastName", ""],
    ["email", "anna@"],
    ["phone", "abc"],
    ["adult", ""],
    ["consentData", ""],
    ["consentPublish", ""],
  ])("rejects %s = %j", (field, value) => {
    const result = parseTalent(form({ ...talent, [field]: value }));
    expect("errors" in result && Object.keys(result.errors)).toEqual([field]);
  });
});

describe("parseInquiry", () => {
  it("accepts a complete inquiry", () => expect(parseInquiry(form(inquiry))).toMatchObject({ data: { name: "Piotr", consentShare: true } }));

  it.each([["name", ""], ["email", "x"], ["phone", "12"], ["message", "Hej"], ["consentShare", ""]])("rejects %s = %j", (field, value) => {
    const result = parseInquiry(form({ ...inquiry, [field]: value }));
    expect("errors" in result && Object.keys(result.errors)).toEqual([field]);
  });
});

describe("readPhoto", () => {
  const file = (bytes: number[], size = bytes.length) => {
    const data = new Uint8Array(size);
    data.set(bytes);
    return new File([data], "foto.jpg", { type: "image/jpeg" });
  };

  it("is optional", async () => {
    expect(await readPhoto(null)).toEqual({});
    expect(await readPhoto(file([]))).toEqual({});
  });
  it("encodes a JPEG", async () => expect(await readPhoto(file([0xff, 0xd8, 0xff, 1]))).toEqual({ photo: "/9j/AQ==" }));
  it("rejects other files, whatever type they claim", async () => expect(await readPhoto(file([1, 2, 3, 4]))).toHaveProperty("error"));
  it("rejects a file that is too large", async () => expect(await readPhoto(file([0xff, 0xd8, 0xff], PHOTO_MAX_BYTES + 1))).toHaveProperty("error"));
});

describe("talentCount", () => {
  it("uses Polish plural forms", () => expect([1, 2, 5, 12, 22].map(talentCount)).toEqual(["1 talent", "2 talenty", "5 talentów", "12 talentów", "22 talenty"]));
});
