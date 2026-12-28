import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { beforeEach, describe, expect, it } from "vitest";

/* runs the real Google script against in-memory stand-ins for the Google services */
const code = readFileSync(new URL("./apps-script.gs", import.meta.url), "utf8");

type Mail = { to: string; subject: string; body: string; options: { replyTo?: string; htmlBody?: string; attachments?: unknown[] } };
type Row = unknown[];

function start() {
  const tabs: Record<string, Row[]> = {};
  const mails: Mail[] = [];
  const drafts: Record<string, unknown>[] = [];
  const files: string[] = [];
  const broken = new Set<"mail" | "sanity" | "drive">();
  let locked = false;
  const props: Record<string, string> = {
    SECRET: "s3cret",
    NOTIFY_EMAILS: "koordynator@example.pl",
    REPLY_TO: "kontakt@example.pl",
    SANITY_PROJECT_ID: "abc",
    SANITY_TOKEN: "token",
  };

  const sheet = (rows: Row[]) => ({
    appendRow: (row: Row) => void rows.push([...row]),
    setFrozenRows: () => {},
    getLastRow: () => rows.length,
    getRange: (r: number, c: number, h = 1, w = 1) => ({
      setFontWeight: () => {},
      getValues: () => rows.slice(r - 1, r - 1 + h).map((row) => row.slice(c - 1, c - 1 + w)),
      setValue: (value: unknown) => void (rows[r - 1][c - 1] = value),
    }),
  });
  const properties = {
    getProperty: (key: string) => props[key] ?? null,
    setProperty: (key: string, value: string) => void (props[key] = value),
  };
  const folder = {
    getId: () => "folder",
    createFile: (blob: { name: string }) => {
      if (broken.has("drive")) throw new Error("Drive down");
      files.push(blob.name);
      return { getUrl: () => `https://drive.example/${blob.name}` };
    },
  };
  const context = createContext({
    console: { log() {}, warn() {}, error() {} },
    PropertiesService: { getScriptProperties: () => properties },
    LockService: { getScriptLock: () => ({ waitLock: () => void (locked = true), releaseLock: () => void (locked = false) }) },
    SpreadsheetApp: {
      flush() {},
      getActiveSpreadsheet: () => ({
        getSheetByName: (name: string) => (tabs[name] ? sheet(tabs[name]) : null),
        insertSheet: (name: string) => sheet((tabs[name] = [])),
        getUrl: () => "https://sheet.example",
      }),
    },
    GmailApp: {
      getAliases: () => [],
      sendEmail: (to: string, subject: string, body: string, options: Mail["options"]) => {
        if (locked) throw new Error("mail sent while holding the lock");
        if (broken.has("mail")) throw new Error("quota");
        mails.push({ to, subject, body, options });
      },
    },
    DriveApp: { createFolder: () => folder, getFolderById: () => folder },
    Utilities: { base64Decode: (text: string) => Buffer.from(text, "base64"), newBlob: (bytes: Buffer, type: string, name: string) => ({ bytes, type, name }) },
    UrlFetchApp: {
      fetch: (_url: string, init: { payload: string }) => {
        if (!broken.has("sanity")) drafts.push(JSON.parse(init.payload).mutations[0].createIfNotExists);
        return { getResponseCode: () => (broken.has("sanity") ? 503 : 200), getContentText: () => "" };
      },
    },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (text: string) => ({ setMimeType: () => ({ getContent: () => text }) }) },
  });
  runInContext(code, context);

  const post = (data: object) =>
    JSON.parse((context.doPost as (e: object) => { getContent(): string })({ postData: { contents: JSON.stringify({ secret: "s3cret", ...data }) } }).getContent());
  /* a tab as objects keyed by the Polish headers */
  const tab = (name: string) => (tabs[name] ?? []).slice(1).map((row) => Object.fromEntries((tabs[name][0] as string[]).map((header, i) => [header, row[i]])));
  return { post, tab, tabs, mails, drafts, files, broken, props, digest: () => (context.dailyDigest as () => void)(), testTalent: () => (context.testTalent as () => void)() };
}

const talent = {
  kind: "talent",
  title: "Koszenie trawnika",
  category: "Dom i ogród",
  description: "Skoszę trawnik.\nMam kosiarkę.",
  suggested: 80,
  unit: "za trawnik",
  repeat: "many",
  area: "Morasko",
  firstName: "Anna",
  lastName: "Kowalska",
  email: "anna@example.pl",
  phone: "+48 600 123 456",
  adult: true,
  consentData: true,
  consentPublish: true,
  consentVersion: "v1",
};
const inquiry = { kind: "inquiry", code: "TAL-001", title: "Koszenie trawnika", suggested: 80, name: "Piotr", email: "piotr@example.pl", phone: "", message: "Sobota?", consentShare: true };

let google: ReturnType<typeof start>;
beforeEach(() => void (google = start()));

describe("access", () => {
  it("rejects a wrong secret and an unknown kind", () => {
    expect(google.post({ ...talent, secret: "zły" })).toEqual({ ok: false, error: "unauthorized" });
    expect(google.post({ kind: "inne" })).toEqual({ ok: false, error: "unknown kind" });
    expect(google.tabs).toEqual({});
  });
});

describe("landing sign-up", () => {
  const signup = { firstName: "Jan", lastName: "Nowak", email: "jan@example.pl", phone: "+48600", newsletter: true, financial: true, buildTasks: ["fundamenty"] };

  it("is stored as before when it has no kind", () => {
    google.props.SEND_CONFIRMATION = "tak";
    expect(google.post(signup)).toEqual({ ok: true });
    expect(google.tab("Zgłoszenia")[0]).toMatchObject({ Imię: "Jan", Telefon: "'+48600", "Wieści o postępach": "TAK", "Przy czym pomoże": "fundamenty" });
    expect(google.mails[0]).toMatchObject({ to: "jan@example.pl", options: { replyTo: "kontakt@example.pl" } });
    expect(google.mails[0].options.htmlBody).toContain("22 1020 4027 0000 1902 1266 5271");
  });

  it("is kept when the confirmation cannot be sent", () => {
    google.props.SEND_CONFIRMATION = "tak";
    google.broken.add("mail");
    expect(google.post(signup)).toEqual({ ok: true });
    expect(google.tab("Zgłoszenia")).toHaveLength(1);
  });
});

describe("new talent", () => {
  it("gets a code, a row, a draft and an e-mail to the moderators", () => {
    expect(google.post(talent)).toEqual({ ok: true, code: "TAL-001" });
    expect(google.tab("Talenty")[0]).toMatchObject({ Kod: "TAL-001", "E-mail": "anna@example.pl", "Jak często": "wielokrotnie", "Szkic w panelu": "TAK" });
    expect(google.drafts[0]).toMatchObject({ _id: "drafts.talent-tal-001", _type: "talent", code: "TAL-001", author: "Anna K.", suggested: 80, repeat: "many" });
    expect(google.mails).toHaveLength(1);
    expect(google.mails[0]).toMatchObject({ to: "koordynator@example.pl", options: { replyTo: "anna@example.pl" } });
    expect(google.mails[0].body).toContain("/studio/intent/edit/id=talent-tal-001;type=talent");
  });

  it("never sends private data to Sanity", () => {
    google.post(talent);
    expect(JSON.stringify(google.drafts)).not.toMatch(/Kowalska|anna@|600 123/);
  });

  it("keeps the photo on Drive and attaches it for the moderators", () => {
    google.post({ ...talent, photo: Buffer.from("jpeg").toString("base64") });
    expect(google.files).toEqual(["TAL-001.jpg"]);
    expect(google.tab("Talenty")[0]["Zdjęcie"]).toBe("https://drive.example/TAL-001.jpg");
    expect(google.mails[0].options.attachments).toHaveLength(1);
    expect(JSON.stringify(google.drafts)).not.toContain("photo");
  });

  it("escapes HTML from the form", () => {
    google.post({ ...talent, title: "<b>Ciasto</b>" });
    expect(google.mails[0].options.htmlBody).not.toContain("<b>");
  });

  it("does not reuse the code of a deleted row", () => {
    google.post(talent);
    google.tabs["Talenty"].pop();
    expect(google.post(talent).code).toBe("TAL-002");
  });

  it("survives failures of Drive, Sanity and mail, and retries the draft with the daily summary", () => {
    for (const service of ["drive", "sanity"] as const) google.broken.add(service);
    expect(google.post({ ...talent, photo: "aaaa" })).toEqual({ ok: true, code: "TAL-001" });
    expect(google.mails[0].body).toMatch(/Zdjęcia nie udało się zapisać na Dysku.*Szkicu nie udało się utworzyć/);
    expect(google.mails[0].body).not.toContain("/studio/");

    google.broken.add("mail");
    expect(google.post(talent)).toEqual({ ok: true, code: "TAL-002" });

    google.broken.clear();
    google.digest();
    expect(google.drafts.map((d) => d.code)).toEqual(["TAL-001", "TAL-002"]);
    expect(google.drafts[0]).toMatchObject({ repeat: "many", author: "Anna K." });
    expect(google.tab("Talenty").every((t) => t["Szkic w panelu"] === "TAK")).toBe(true);
  });
});

describe("publication", () => {
  it("tells the author once", () => {
    google.post(talent);
    google.mails.length = 0;
    expect(google.post({ kind: "published", code: "TAL-001" })).toEqual({ ok: true });
    expect(google.post({ kind: "published", code: "TAL-001" })).toMatchObject({ skipped: "already notified" });
    expect(google.mails.map((m) => m.to)).toEqual(["anna@example.pl"]);
    expect(google.mails[0].body).toContain("https://kapliczkamorasko.pl/talenty/TAL-001");
  });

  it("reports a failed e-mail, so the next call tries again", () => {
    google.post(talent);
    google.broken.add("mail");
    expect(google.post({ kind: "published", code: "TAL-001" }).ok).toBe(false);
    google.broken.clear();
    expect(google.post({ kind: "published", code: "TAL-001" })).toEqual({ ok: true });
  });

  it("ignores codes that are not in the sheet", () => {
    expect(google.post({ kind: "published", code: "TAL-009" })).toMatchObject({ ok: true, skipped: "unknown code" });
  });
});

describe("inquiry", () => {
  it("is stored and reaches both the author and the coordinator", () => {
    google.post(talent);
    google.mails.length = 0;
    expect(google.post(inquiry)).toEqual({ ok: true });
    expect(google.tab("Zapytania")[0]).toMatchObject({ "Kod talentu": "TAL-001", "E-mail": "piotr@example.pl", Wiadomość: "Sobota?" });
    expect(google.mails.map((m) => [m.to, m.options.replyTo])).toEqual([
      ["anna@example.pl", "piotr@example.pl"],
      ["koordynator@example.pl", "piotr@example.pl"],
    ]);
    expect(google.mails[0].body).toContain("/wplac?kod=TAL-001&kwota=80");
  });

  it("warns the coordinator when the author cannot be reached", () => {
    google.post(inquiry);
    expect(google.mails.map((m) => m.to)).toEqual(["koordynator@example.pl"]);
    expect(google.mails[0].body).toContain("autor nie dostał tej wiadomości");
  });
});

describe("daily summary", () => {
  it("lists new sign-ups, talents and inquiries once", () => {
    google.post({ firstName: "Jan", lastName: "Nowak", email: "jan@example.pl", newsletter: true });
    google.post(talent);
    google.post(inquiry);
    google.mails.length = 0;
    google.digest();
    expect(google.mails).toHaveLength(1);
    expect(google.mails[0].subject).toContain("(3)");
    expect(google.mails[0].body).toMatch(/Jan Nowak – wieści[\s\S]*TAL-001 Koszenie trawnika – Anna Kowalska \(do sprawdzenia\)[\s\S]*TAL-001 Koszenie trawnika – Piotr/);
    google.digest();
    expect(google.mails).toHaveLength(1);
  });
});

describe("testTalent", () => {
  it("adds a draft, or explains what is missing", () => {
    google.testTalent();
    expect(google.drafts).toHaveLength(1);
    delete google.props.SANITY_TOKEN;
    expect(google.testTalent).toThrow(/SANITY_TOKEN/);
  });
});
