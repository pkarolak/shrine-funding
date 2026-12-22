import { describe, expect, it } from "vitest";

import { bank } from "./data";

describe("bank details", () => {
  it("use a valid Polish account number (IBAN checksum)", () => {
    const digits = bank.account.replace(/\s/g, "");
    expect(digits).toMatch(/^\d{26}$/);
    // move "PL" + check digits to the end, P=25, L=21
    const rearranged = digits.slice(2) + "2521" + digits.slice(0, 2);
    expect(BigInt(rearranged) % BigInt(97)).toBe(BigInt(1));
  });

  it("match the leaflet", () => {
    expect(bank.account).toBe("22 1020 4027 0000 1902 1266 5271");
    expect(bank.title).toBe("Na Kapliczkę Matki Bożej");
  });
});
