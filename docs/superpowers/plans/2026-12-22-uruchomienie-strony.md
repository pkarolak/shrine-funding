# Uruchomienie strony kapliczki — plan implementacji i wdrożenia

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Etap 1: działający landing do zbierania kontaktów pod `kapliczkamorasko.pl` (także `/pomoc` z kodu QR na kartce kolędowej), zanim proboszcz rozda pierwsze kartki. Etap 2: pełna strona z prawdziwymi wpłatami, kroniką budowy i giełdą talentów.

**Architecture:** Etap 1 to obecna aplikacja Next.js w trybie `SITE_MODE=zapowiedz` na Vercelu (region Frankfurt). Zgłoszenia idą server action → Google Apps Script → arkusz parafii. Domena z home.pl wskazuje na Vercel. Etap 2 (rekomendacja do potwierdzenia) dodaje CMS Sanity jako panel parafii dla kroniki, stanu zbiórki i katalogu talentów. Dane osobowe zostają w arkuszu parafii, a płatności online wchodzą dopiero po podpisaniu umowy z operatorem.

**Tech Stack:** Next.js 16.5.1 (App Router, `src/proxy.ts`), React 19.3, Tailwind 4, Base UI/shadcn, Vitest 5, Google Apps Script, Vercel. W etapie 2: Sanity (`next-sanity`), opcjonalnie Playwright i operator płatności (Przelewy24, PayU, Tpay albo Stripe).

## Global Constraints

- Teksty na stronie po polsku, w „ludzkim” tonie. Wszędzie „kapliczka”, nigdy „kaplica”.
- Link z kartki: `https://kapliczkamorasko.pl/pomoc`. Musi działać, dopóki kartki krążą, czyli praktycznie zawsze. Domena wymaga automatycznego odnawiania (rejestracja 21.12.2026).
- Konto parafii: `22 1020 4027 0000 1902 1266 5271`, tytuł wpłaty „Na Kapliczkę Matki Bożej”. Oba są już wydrukowane na kartce, więc nie wolno ich zmieniać bez nowego nakładu.
- E-mail kontaktowy: `kontakt@kapliczkamorasko.pl`.
- Administrator danych: Parafia pw. Ścięcia św. Jana Chrzciciela, ul. Sióstr Misjonarek 8, 61-680 Poznań. Podstawa prawna: Dekret ogólny KEP z 13.03.2018. Retencja zgłoszeń do 31.12.2027.
- Każda zmiana treści zgód lub klauzuli podbija `consentVersion` w `src/lib/signup.ts`.
- W trybie `zapowiedz` nie może być osiągalna żadna strona z danymi pokazowymi (`/wplac`, `/talenty`, `/panel`…).
- Styl kodu: długie linie (brak Prettiera, **nie uruchamiać `npx prettier`**), komentarze tylko tam, gdzie kod nie mówi sam za siebie.
- Przed pisaniem kodu Next.js sprawdzić odpowiedni przewodnik w `node_modules/next/dist/docs/` (zasada z `AGENTS.md`).
- Commity i push bezpośrednio na `main` (repo `git@github.com:pkarolak/shrine-funding.git`). Vercel wdraża `main` jako produkcję.

---

## Stan wyjściowy (22.12.2026)

| Element | Stan |
|---|---|
| Landing `/dolacz` (formularz, zgody, klauzula `/prywatnosc`) | gotowy, przetestowany lokalnie z atrapą webhooka |
| Tryb `SITE_MODE=zapowiedz` w `src/proxy.ts` (`/` → landing, `/pomoc` → landing, reszta → `/`) | gotowy |
| Skrypt `docs/zgloszenia/apps-script.gs` + instrukcja `docs/zgloszenia/README.md` | gotowe, **niewdrożone** |
| Domena `kapliczkamorasko.pl` | zarejestrowana w home.pl, DNS home.pl, **brak rekordów A i MX** |
| Skrzynka `kontakt@kapliczkamorasko.pl` | **nie istnieje** (brak MX) |
| Projekt na Vercelu | **brak** |
| Klauzula: e-mail inspektora ochrony danych | **placeholder** |
| Numer konta w kodzie (`src/lib/data.ts`) | **fikcyjny**, a landing nie pokazuje numeru |
| Testy automatyczne | **brak** |
| Pełna strona (`/`, `/wplac`, `/talenty`, `/postepy`, `/panel`) | wersja pokazowa: dane przykładowe, `localStorage`, panel bez backendu |

---

# ETAP 1 — Landing do zbierania kontaktów

**Termin:** przed rozdaniem pierwszych kartek, czyli zanim kartki pójdą do druku i rozdania. Kod (zadania 1–6) da się zrobić w jeden dzień. Najdłużej trwają konta i DNS (część W), więc trzeba zacząć je równolegle.

## Decyzje do podjęcia przed wdrożeniem

| # | Decyzja | Rekomendacja | Dlaczego |
|---|---|---|---|
| D1 | Czyje konta (Google, Vercel, home.pl)? | Google: konto parafii. Vercel i home.pl: konto parafii albo Twoje z dostępem dla parafii. Hasła w menedżerze haseł parafii. | Dane osobowe są własnością parafii. Projekt nie może zależeć od jednej osoby. |
| D2 | Plan Vercel | Na start Hobby (0 zł). Przed etapem 2 sprawdzić warunki, bo Hobby jest formalnie „do użytku osobistego, niekomercyjnego”; dla strony parafii bezpieczniej Pro (ok. 20 USD/mies.). Alternatywa: Netlify. | Ruch jest mały, ale zbiórka pieniędzy to nie projekt prywatny. |
| D3 | Skrzynka `kontakt@` | Zoho Mail Free (do 5 skrzynek, serwery w UE, wysyłka i odbiór) albo skrzynka w home.pl, jeśli parafia ją ma. Samo przekierowanie na Gmail (np. ImprovMX) wystarczy tylko do odbioru. | Adres jest na kartce, landingu i w mailach potwierdzających, więc musi i odbierać, i wysyłać odpowiedzi. |
| D4 | Kto czyta zgłoszenia i w jakim czasie odpowiada | 1–2 koordynatorów, codzienne podsumowanie e-mailem (zadanie 3), odpowiedź do 7 dni. | Bez tego zgłoszenia leżą w arkuszu. |

## Mapa plików (etap 1)

| Plik | Zmiana | Odpowiedzialność |
|---|---|---|
| `package.json`, `vitest.config.ts` | nowe skrypty i konfiguracja | testy jednostkowe |
| `src/lib/signup.test.ts` | nowy | walidacja formularza |
| `src/proxy.test.ts` | nowy | routing trybu zapowiedzi i `/pomoc` |
| `src/app/(zapowiedz)/dolacz/actions.test.ts` | nowy | zapis zgłoszenia do webhooka |
| `src/lib/site.ts` | nowy | adres strony i tryb zapowiedzi w jednym miejscu |
| `src/proxy.ts` | modyfikacja | używa `isLaunchMode()` |
| `src/lib/data.ts`, `src/lib/data.test.ts` | prawdziwe konto + test IBAN | dane do przelewu |
| `src/components/transfer-details.tsx` | eksport `CopyRow`, bez dopisku „fikcyjny” | kopiowanie danych |
| `src/components/join-form.tsx` | numer konta w opcji „Pomogę finansowo” | landing |
| `docs/zgloszenia/apps-script.gs`, `docs/zgloszenia/README.md` | `replyTo`, konto w potwierdzeniu, dzienne podsumowanie, test | arkusz i maile |
| `src/app/layout.tsx`, `src/app/(zapowiedz)/dolacz/page.tsx` | `metadataBase`, Open Graph, canonical | udostępnianie linku |
| `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/sitemap.test.ts` | nowe | wyszukiwarki |
| `docs/og/build.mjs`, `src/app/opengraph-image.png`, `src/app/opengraph-image.alt.txt` | nowe | obrazek przy udostępnianiu (Facebook, WhatsApp, Messenger) |
| `next.config.ts`, `vercel.json` | nagłówki bezpieczeństwa, region `fra1` | bezpieczeństwo, dane w UE |
| `scripts/mock-webhook.mjs` | nowy | lokalna próba generalna |

---

### Task 1: Testy jednostkowe dla tego, co już działa

Zabezpiecza formularz, routing i zapis zgłoszeń przed regresją przy dalszych zmianach. Testy opisują obecne zachowanie, więc **przechodzą od razu**. Jeśli któryś nie przejdzie, to znaczy, że znalazł błąd: zatrzymaj się i zgłoś go, nie poprawiaj testu.

**Files:**
- Create: `vitest.config.ts`, `src/lib/signup.test.ts`, `src/proxy.test.ts`, `src/app/(zapowiedz)/dolacz/actions.test.ts`
- Modify: `package.json` (scripts, devDependencies)

**Interfaces:**
- Consumes: `parseSignup(form: FormData)`, `proxy(request: NextRequest)`, `submitSignup(prev: SignupState, form: FormData)`, `consentVersion`, `controller`
- Produces: `npm test` (Vitest, `src/**/*.test.ts`), alias `@/` → `src/`

- [ ] **Step 1: Zainstaluj Vitest**

Run: `npm install -D vitest@^5.1.2`
Expected: `vitest` w `devDependencies`, brak błędów.

- [ ] **Step 2: Dodaj konfigurację**

`vitest.config.ts`:

```ts
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
```

W `package.json` w `scripts` dodaj `"test": "vitest run"` i `"test:watch": "vitest"`.

- [ ] **Step 3: Testy walidacji** — `src/lib/signup.test.ts`

```ts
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
```

- [ ] **Step 4: Testy routingu** — `src/proxy.test.ts`

```ts
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { proxy } from "./proxy";

const origin = "https://kapliczkamorasko.pl";
const run = (path: string) => proxy(new NextRequest(new URL(path, origin)));
const rewrittenTo = (res: Response) => res.headers.get("x-middleware-rewrite");
const passedThrough = (res: Response) => res.headers.get("x-middleware-next") === "1";

afterEach(() => vi.unstubAllEnvs());

describe("proxy in launch mode", () => {
  beforeEach(() => vi.stubEnv("SITE_MODE", "zapowiedz"));

  it("serves the landing at /", () => expect(rewrittenTo(run("/"))).toBe(`${origin}/dolacz`));
  it("serves the landing at the leaflet address /pomoc", () => expect(rewrittenTo(run("/pomoc"))).toBe(`${origin}/dolacz`));
  it("lets the landing and the privacy notice through", () => {
    expect(passedThrough(run("/dolacz"))).toBe(true);
    expect(passedThrough(run("/prywatnosc"))).toBe(true);
  });
  it("sends demo pages back to /", () => {
    for (const path of ["/wplac", "/talenty", "/panel", "/postepy/startujemy-ze-zbiorka"]) {
      const res = run(path);
      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe(`${origin}/`);
    }
  });
});

describe("proxy with the full site", () => {
  beforeEach(() => vi.stubEnv("SITE_MODE", ""));

  it("still sends the leaflet address to the form", () => expect(rewrittenTo(run("/pomoc"))).toBe(`${origin}/dolacz`));
  it("passes other pages through", () => {
    expect(passedThrough(run("/"))).toBe(true);
    expect(passedThrough(run("/wplac"))).toBe(true);
  });
});
```

- [ ] **Step 5: Testy zapisu zgłoszenia** — `src/app/(zapowiedz)/dolacz/actions.test.ts`

```ts
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { consentVersion, controller } from "@/lib/signup";

import { submitSignup } from "./actions";

const idle = { status: "idle" } as const;
const form = (extra: Record<string, string> = {}) => {
  const f = new FormData();
  const fields = { firstName: "Anna", lastName: "Nowak", email: "anna@example.pl", newsletter: "on", consentData: "on", consentContact: "on", ...extra };
  for (const [key, value] of Object.entries(fields)) f.append(key, value);
  return f;
};

beforeEach(() => {
  vi.stubEnv("SIGNUP_WEBHOOK_URL", "https://script.example/exec");
  vi.stubEnv("SIGNUP_WEBHOOK_SECRET", "s3cret");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("submitSignup", () => {
  it("forwards a valid sign-up with the secret and the consent version", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);

    expect(await submitSignup(idle, form())).toEqual({ status: "success", firstName: "Anna" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://script.example/exec");
    expect(JSON.parse(init.body)).toMatchObject({ secret: "s3cret", consentVersion, email: "anna@example.pl", newsletter: true });
  });

  it("tells the user to write in when the sheet rejects the sign-up", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ ok: false, error: "unauthorized" })));
    const result = await submitSignup(idle, form());
    expect(result.status).toBe("error");
    expect(result.status === "error" && result.message).toContain(controller.email);
  });

  it("pretends success for bots that fill the honeypot, without storing anything", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await submitSignup(idle, form({ website: "http://spam.example" }))).toEqual({ status: "success", firstName: "" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuses to accept sign-ups in production when the webhook is not configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SIGNUP_WEBHOOK_URL", "");
    expect((await submitSignup(idle, form())).status).toBe("error");
  });
});
```

- [ ] **Step 6: Uruchom testy**

Run: `npm test`
Expected: `3 passed` (pliki), wszystkie testy zielone.

- [ ] **Step 7: Sprawdź typy i lint**, bo `next build` sprawdza typy również w plikach testów

Run: `npx tsc --noEmit && npm run lint`
Expected: brak błędów.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/lib/signup.test.ts src/proxy.test.ts "src/app/(zapowiedz)/dolacz/actions.test.ts"
git commit -m "Testy: walidacja zgłoszeń, routing zapowiedzi, zapis do arkusza"
```

---

### Task 2: Prawdziwe konto parafii w kodzie i na landingu

Ktoś, kto zaznaczy „Pomogę finansowo”, od razu widzi numer konta i tytuł z przyciskami „kopiuj”, tak samo jak na kartce.

**Files:**
- Create: `src/lib/data.test.ts`
- Modify: `src/lib/data.ts:15-20`, `src/components/transfer-details.tsx`, `src/components/join-form.tsx:187-194`

**Interfaces:**
- Produces: `bank.account = "22 1020 4027 0000 1902 1266 5271"`, `bank.title = "Na Kapliczkę Matki Bożej"`, eksport `CopyRow({ label, value, display? })` z `@/components/transfer-details`

- [ ] **Step 1: Napisz test, który pilnuje numeru konta (suma kontrolna IBAN)**

`src/lib/data.test.ts`:

```ts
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
```

- [ ] **Step 2: Uruchom — ma nie przejść**

Run: `npx vitest run src/lib/data.test.ts`
Expected: FAIL. Fikcyjny numer `00 0000…` nie przechodzi sumy kontrolnej.

- [ ] **Step 3: Wpisz prawdziwe dane** w `src/lib/data.ts`

```ts
export const bank = {
  recipient: "Parafia Rzymskokatolicka pw. Ścięcia św. Jana Chrzciciela",
  address: "ul. Sióstr Misjonarek 8, 61-680 Poznań",
  account: "22 1020 4027 0000 1902 1266 5271",
  title: "Na Kapliczkę Matki Bożej",
};
```

- [ ] **Step 4: Uruchom — ma przejść**

Run: `npx vitest run src/lib/data.test.ts`
Expected: PASS.

- [ ] **Step 5: Udostępnij `CopyRow` i usuń dopisek o fikcyjnym numerze** w `src/components/transfer-details.tsx`

Zmień `function CopyRow(` na `export function CopyRow(` i usuń akapit:

```tsx
      <p className="text-sm text-muted-ink sm:col-span-2">
        Numer konta w wersji pokazowej jest fikcyjny. Docelowo podamy rachunek parafii przeznaczony na kapliczkę.
      </p>
```

- [ ] **Step 6: Pokaż dane w opcji „Pomogę finansowo”** w `src/components/join-form.tsx`

Importy:

```tsx
import { CopyRow } from "@/components/transfer-details";
import { bank } from "@/lib/data";
```

Zamień samozamykający się `HelpOption name="financial"` na wersję z treścią widoczną po zaznaczeniu:

```tsx
        <HelpOption
          name="financial"
          icon={HandCoinsIcon}
          checked={checks.financial}
          onChange={check("financial")}
          title="Pomogę finansowo"
          description="Wpłaty można już dokonać na konto parafii z dopiskiem „Na Kapliczkę Matki Bożej”."
        >
          <CopyRow label="Numer konta parafii" value={bank.account.replace(/\s/g, "")} display={bank.account} />
          <CopyRow label="Tytuł przelewu" value={bank.title} />
        </HelpOption>
```

- [ ] **Step 7: Sprawdź w przeglądarce** (`npm run dev`, `http://127.0.0.1:4317/dolacz`, szerokość 390 px i desktop)

Expected: po zaznaczeniu „Pomogę finansowo” pod opisem są dwa wiersze z ikoną kopiowania. Kliknięcie kopiuje i pokazuje „Skopiowano: …”, a przycisk kopiowania nie odznacza kafelka.

- [ ] **Step 8: Testy, typy, commit**

Run: `npm test && npx tsc --noEmit && npm run lint`

```bash
git add src/lib/data.ts src/lib/data.test.ts src/components/transfer-details.tsx src/components/join-form.tsx
git commit -m "Prawdziwe konto parafii, numer konta na landingu"
```

---

### Task 3: Apps Script — odpowiedzi na kontakt@, dane do wpłaty w potwierdzeniu, dzienne podsumowanie

Koordynatorzy nie muszą codziennie zaglądać do arkusza, bo raz dziennie dostają listę nowych zgłoszeń. Jedna wiadomość dziennie zamiast maila przy każdym zgłoszeniu oszczędza dzienny limit 100 maili zwykłego konta Gmail.

**Files:**
- Modify: `docs/zgloszenia/apps-script.gs`, `docs/zgloszenia/README.md`

**Interfaces:**
- Consumes: payload z `submitSignup` (`firstName`, `email`, `build`, `talents`, `newsletter`, `financial`, `message`, …)
- Produces: właściwości skryptu `REPLY_TO`, `NOTIFY_EMAILS`, `DIGEST_ROW`; funkcje `dailyDigest()` i `testSignup()`

- [ ] **Step 1: Dane do wpłaty i adres zwrotny w potwierdzeniu.** W `apps-script.gs` pod `TASK_LABELS` dodaj:

```js
const ACCOUNT = "22 1020 4027 0000 1902 1266 5271";
const TRANSFER_TITLE = "Na Kapliczkę Matki Bożej";
```

W `sendConfirmation` zamień wywołanie `MailApp.sendEmail` na:

```js
  const props = PropertiesService.getScriptProperties();
  const payment = data.financial
    ? "Wpłaty można dokonać na konto parafii:\n" + ACCOUNT + "\nz dopiskiem „" + TRANSFER_TITLE + "”.\n\n"
    : "";
  const message = {
    to: data.email,
    name: "Kapliczka Matki Bożej Gietrzwałdzkiej – Parafia Morasko",
    subject: "Dziękujemy za zgłoszenie – kapliczka na Morasku",
    body:
      "Szczęść Boże, " + data.firstName + "!\n\n" +
      "Dziękujemy za zgłoszenie. Zapisaliśmy: " + ways.join(", ") + ".\n" +
      "Koordynatorzy odezwą się, gdy zaplanujemy pierwsze prace.\n\n" +
      payment +
      "Jeśli chcesz zmienić lub usunąć swoje dane, odpowiedz na tę wiadomość.\n\n" +
      "Parafia pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku",
  };
  const replyTo = props.getProperty("REPLY_TO");
  if (replyTo) message.replyTo = replyTo;
  MailApp.sendEmail(message);
```

- [ ] **Step 2: Dzienne podsumowanie dla koordynatorów.** Dopisz na końcu pliku:

```js
/** Run daily from a time-driven trigger; e-mails coordinators the rows added since the previous run. */
function dailyDigest() {
  const props = PropertiesService.getScriptProperties();
  const to = props.getProperty("NOTIFY_EMAILS");
  if (!to) return;
  const sheet = getSheet();
  const last = Number(props.getProperty("DIGEST_ROW") || 1);
  const end = sheet.getLastRow();
  if (end <= last) return;

  const rows = sheet.getRange(last + 1, 1, end - last, COLUMNS.length).getValues();
  const col = (key) => COLUMNS.findIndex(([k]) => k === key);
  const kinds = [["build", "budowa"], ["talents", "talenty"], ["newsletter", "wieści"], ["financial", "wpłata"]];
  const lines = rows.map((r) => {
    const ways = kinds.filter(([k]) => r[col(k)] === "TAK").map(([, label]) => label);
    return "• " + r[col("firstName")] + " " + r[col("lastName")] + " – " + ways.join(", ") + (r[col("message")] ? " (z wiadomością)" : "");
  });
  MailApp.sendEmail({
    to: to,
    subject: "Kapliczka: nowe zgłoszenia (" + rows.length + ")",
    body: "Nowe zgłoszenia od ostatniego podsumowania:\n\n" + lines.join("\n") + "\n\nArkusz: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
  props.setProperty("DIGEST_ROW", String(end));
}

/** Manual check from the Apps Script editor: appends a test row and sends the confirmation to REPLY_TO. */
function testSignup() {
  const props = PropertiesService.getScriptProperties();
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        secret: props.getProperty("SECRET"),
        submittedAt: new Date().toISOString(),
        firstName: "Test",
        lastName: "Testowy",
        email: props.getProperty("REPLY_TO"),
        financial: true,
        newsletter: true,
        consentData: true,
        consentContact: true,
        consentVersion: "test",
      }),
    },
  });
  console.log(res.getContent());
}
```

- [ ] **Step 3: Zaktualizuj `docs/zgloszenia/README.md`.** W punkcie 1.3 dopisz właściwości:

```markdown
   - `REPLY_TO` – `kontakt@kapliczkamorasko.pl` (odpowiedzi na potwierdzenia trafiają tam, a nie na Gmail parafii),
   - `NOTIFY_EMAILS` – adresy koordynatorów po przecinku (dzienne podsumowanie nowych zgłoszeń).
```

Po punkcie 1.4 dodaj:

```markdown
5. **Wyzwalacze** (ikona budzika) → **Dodaj wyzwalacz** → funkcja `dailyDigest`, źródło: według czasu,
   codziennie, 19:00–20:00. Przy pierwszym uruchomieniu zatwierdź uprawnienia.
6. Test: w edytorze wybierz funkcję `testSignup` → **Uruchom**. W arkuszu pojawi się wiersz „Test Testowy”,
   a na `REPLY_TO` przyjdzie potwierdzenie z numerem konta. Usuń ten wiersz.

Jeśli usuwacie wiersze (np. na prośbę o usunięcie danych), podsumowanie może pominąć zgłoszenia z tego dnia.
W razie wątpliwości ustaw `DIGEST_ROW` na numer ostatniego wiersza, który już omówiliście.
```

- [ ] **Step 4: Sprawdź składnię lokalnie** (Apps Script to JavaScript V8)

Run: `node --check --input-type=commonjs < docs/zgloszenia/apps-script.gs`
Expected: brak wyjścia, kod 0. (Samo `node --check plik.gs` nie zadziała, bo Node nie zna rozszerzenia `.gs`.)

- [ ] **Step 5: Commit**

```bash
git add docs/zgloszenia/apps-script.gs docs/zgloszenia/README.md
git commit -m "Apps Script: replyTo, dane do wpłaty w potwierdzeniu, dzienne podsumowanie"
```

---

### Task 4: Wygląd linku przy udostępnianiu i wyszukiwarki

Link wklejony na Facebooku parafii, w Messengerze czy na WhatsAppie pokaże rycinę i tytuł zamiast pustej ramki. Google dostanie mapę strony zgodną z trybem zapowiedzi.

**Files:**
- Create: `src/lib/site.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/sitemap.test.ts`, `docs/og/build.mjs`, `src/app/opengraph-image.png` (wygenerowany), `src/app/opengraph-image.alt.txt`
- Modify: `src/proxy.ts`, `src/app/layout.tsx:28-34`, `src/app/(zapowiedz)/dolacz/page.tsx:9-13`, `.gitignore`

**Interfaces:**
- Produces: `siteUrl: string`, `isLaunchMode(): boolean`, `baseOpenGraph` z `@/lib/site`

- [ ] **Step 1: Przeczytaj dokumentację** `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/{robots,sitemap,opengraph-image}.md` i `…/functions/generate-metadata.md` (sekcja `metadataBase`).

- [ ] **Step 2: Napisz test mapy strony** — `src/app/sitemap.test.ts`

```ts
import { afterEach, describe, expect, it, vi } from "vitest";

import sitemap from "./sitemap";

afterEach(() => vi.unstubAllEnvs());

describe("sitemap", () => {
  it("lists only the landing and the privacy notice in launch mode", () => {
    vi.stubEnv("SITE_MODE", "zapowiedz");
    expect(sitemap().map((e) => e.url)).toEqual(["https://kapliczkamorasko.pl", "https://kapliczkamorasko.pl/prywatnosc"]);
  });

  it("lists the public pages of the full site", () => {
    vi.stubEnv("SITE_MODE", "");
    expect(sitemap().map((e) => e.url)).toContain("https://kapliczkamorasko.pl/wplac");
  });
});
```

Run: `npx vitest run src/app/sitemap.test.ts`
Expected: FAIL (`Cannot find module './sitemap'`).

- [ ] **Step 3: Wspólne stałe** — `src/lib/site.ts`

```ts
export const siteUrl = "https://kapliczkamorasko.pl";

/* SITE_MODE=zapowiedz publishes only the sign-up landing page; anything else serves the full site */
export const isLaunchMode = () => process.env.SITE_MODE === "zapowiedz";

/* a page's own openGraph replaces the layout's entirely, so pages spread this in */
export const baseOpenGraph = { type: "website", locale: "pl_PL", siteName: "Kapliczka Matki Bożej Gietrzwałdzkiej na Morasku" } as const;
```

W `src/proxy.ts` usuń komentarz o `SITE_MODE`, dodaj `import { isLaunchMode } from "@/lib/site";` i zamień `if (process.env.SITE_MODE !== "zapowiedz") return NextResponse.next();` na `if (!isLaunchMode()) return NextResponse.next();`.

- [ ] **Step 4: Mapa strony i robots**

`src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";

import { isLaunchMode, siteUrl } from "@/lib/site";

const launchPaths = ["/", "/prywatnosc"];
const sitePaths = ["/", "/gietrzwald", "/wplac", "/talenty", "/postepy", "/dolacz", "/prywatnosc"];

export default function sitemap(): MetadataRoute.Sitemap {
  return (isLaunchMode() ? launchPaths : sitePaths).map((path) => ({ url: path === "/" ? siteUrl : `${siteUrl}${path}` }));
}
```

`src/app/robots.ts`:

```ts
import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/panel" }, sitemap: `${siteUrl}/sitemap.xml` };
}
```

Run: `npm test`
Expected: PASS, łącznie z testami proxy z zadania 1.

- [ ] **Step 5: Metadane.** W `src/app/layout.tsx` w obiekcie `metadata` dodaj (import `baseOpenGraph` i `siteUrl` z `@/lib/site`):

```ts
  metadataBase: new URL(siteUrl),
  openGraph: baseOpenGraph,
```

W `src/app/(zapowiedz)/dolacz/page.tsx` rozszerz `metadata` (import `baseOpenGraph` i `isLaunchMode` z `@/lib/site`). W trybie zapowiedzi landing jest pod `/`, a w pełnej stronie pod `/dolacz`:

```ts
  alternates: { canonical: isLaunchMode() ? "/" : "/dolacz" },
  openGraph: {
    ...baseOpenGraph,
    title: "Zbudujmy kapliczkę na Morasku",
    description: "Na 150-lecie objawień w Gietrzwałdzie stawiamy kapliczkę Matki Bożej przy cmentarzu na Morasku. Zgłoś się do pomocy.",
  },
```

- [ ] **Step 6: Generator obrazka 1200 × 630** — `docs/og/build.mjs` (ten sam mechanizm co kartka: HTML → Chrome)

```js
// Obrazek do udostępniania linku: node docs/og/build.mjs → src/app/opengraph-image.png
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const asset = (p) => pathToFileURL(join(root, p)).href;

const html = `<!doctype html>
<html lang="pl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Inter:wght@500;600&display=block&subset=latin-ext" rel="stylesheet">
<style>
  @font-face { font-family: Poltawski; font-style: italic; src: url("${asset("src/fonts/antykwa-poltawskiego/antpolt-italic.otf")}"); }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #f4efe6; color: #1a2036; display: grid; grid-template-columns: 1fr 420px; align-items: center; padding: 0 0 0 90px; font-family: Inter, sans-serif; }
  p.k { font-size: 22px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #8a6a2e; }
  h1 { margin-top: 22px; font: 400 76px/1.02 "Inter Tight", sans-serif; letter-spacing: -0.035em; }
  h1 i { display: block; font: italic 400 80px/1.1 Poltawski, serif; color: #8a6a2e; }
  p.u { margin-top: 34px; font: 500 30px "Inter Tight", sans-serif; }
  img { height: 600px; justify-self: center; mix-blend-mode: multiply; }
</style></head>
<body>
  <div><p class="k">150 lat objawień w Gietrzwałdzie</p><h1>Zbudujmy kapliczkę <i>na Morasku</i></h1><p class="u">kapliczkamorasko.pl</p></div>
  <img src="${asset("public/images/ryciny/kapliczka-figura.webp")}" alt="">
</body></html>`;

const htmlPath = join(here, "og.html");
writeFileSync(htmlPath, html);
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = join(root, "src/app/opengraph-image.png");
execFileSync(chrome, ["--headless=new", "--allow-file-access-from-files", "--hide-scrollbars", "--window-size=1200,630", "--virtual-time-budget=8000", `--screenshot=${out}`, pathToFileURL(htmlPath).href]);
console.log(out);
```

Do `.gitignore` dopisz `docs/og/og.html`. Utwórz `src/app/opengraph-image.alt.txt` z treścią: `Rycina kapliczki z figurą Matki Bożej i napis „Zbudujmy kapliczkę na Morasku”`.

Run: `node docs/og/build.mjs && sips -g pixelWidth -g pixelHeight src/app/opengraph-image.png`
Expected: 1200 × 630, poniżej 1 MB. Obejrzyj plik: tekst nie może być ucięty.

- [ ] **Step 7: Sprawdź w buildzie**

Run: `SITE_MODE=zapowiedz npm run build && SITE_MODE=zapowiedz npx next start -H 127.0.0.1 -p 4317` i w drugim terminalu `curl -s http://127.0.0.1:4317/ | grep -oE '<(meta property="og:|link rel="canonical")[^>]*>' && curl -s http://127.0.0.1:4317/sitemap.xml && curl -s http://127.0.0.1:4317/robots.txt`
Expected: `og:image` z `https://kapliczkamorasko.pl/opengraph-image…`, `og:title` „Zbudujmy kapliczkę na Morasku”, `og:locale` `pl_PL`, canonical na stronę główną `https://kapliczkamorasko.pl` oraz sitemap z dwoma adresami.

Uwaga: `sitemap.ts` i metadane są liczone przy buildzie, dlatego `SITE_MODE` musi być ustawiony już podczas `npm run build`, a jego zmiana na Vercelu zawsze wymaga nowego wdrożenia (README już to mówi).

- [ ] **Step 8: Commit**

```bash
git add src/lib/site.ts src/proxy.ts src/app/robots.ts src/app/sitemap.ts src/app/sitemap.test.ts src/app/layout.tsx "src/app/(zapowiedz)/dolacz/page.tsx" docs/og/build.mjs src/app/opengraph-image.png src/app/opengraph-image.alt.txt .gitignore
git commit -m "Udostępnianie linku: Open Graph, canonical, robots, sitemap"
```

---

### Task 5: Nagłówki bezpieczeństwa i region w UE

**Files:**
- Create: `vercel.json`
- Modify: `next.config.ts`

- [ ] **Step 1: Przeczytaj** `node_modules/next/dist/docs/app/api-reference/config/next-config-js/headers.md`.

- [ ] **Step 2: Nagłówki** w `next.config.ts`, wewnątrz `nextConfig`:

```ts
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
```

- [ ] **Step 3: Region funkcji** — `vercel.json` (dane z formularza nie przechodzą przez serwery w USA, mniejsze opóźnienie):

```json
{
  "regions": ["fra1"]
}
```

- [ ] **Step 4: Sprawdź**

Run: `npm run build && npx next start -H 127.0.0.1 -p 4317` i `curl -sI http://127.0.0.1:4317/dolacz | grep -iE "x-frame|referrer|nosniff|permissions"`
Expected: cztery nagłówki.

- [ ] **Step 5: Commit**

```bash
git add next.config.ts vercel.json
git commit -m "Nagłówki bezpieczeństwa, funkcje w regionie fra1"
```

---

### Task 6: Próba generalna lokalnie (produkcyjny build + atrapa arkusza)

**Files:**
- Create: `scripts/mock-webhook.mjs`
- Modify: `package.json` (script `mock:webhook`)

- [ ] **Step 1: Atrapa Apps Script** — `scripts/mock-webhook.mjs`:

```js
// Local stand-in for the Apps Script web app: POST /exec answers with a 302 to a JSON result, like Google does.
// SIGNUP_WEBHOOK_URL=http://127.0.0.1:4400/exec SIGNUP_WEBHOOK_SECRET=test-secret
import http from "node:http";

let last = null;
http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/exec") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        const data = JSON.parse(body);
        last = data.secret === "test-secret" ? { ok: true } : { ok: false, error: "unauthorized" };
        console.log("RECEIVED", JSON.stringify(data));
        res.writeHead(302, { Location: "/echo" });
        res.end();
      });
      return;
    }
    if (req.url === "/echo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(last));
      return;
    }
    res.writeHead(404);
    res.end();
  })
  .listen(4400, "127.0.0.1", () => console.log("mock webhook on http://127.0.0.1:4400/exec"));
```

W `package.json`: `"mock:webhook": "node scripts/mock-webhook.mjs"`.

- [ ] **Step 2: Uruchom**: terminal A `npm run mock:webhook`, terminal B:

```bash
export SITE_MODE=zapowiedz SIGNUP_WEBHOOK_URL=http://127.0.0.1:4400/exec SIGNUP_WEBHOOK_SECRET=test-secret
npm run build && npx next start -H 127.0.0.1 -p 4317
```

- [ ] **Step 3: Lista kontrolna** (telefon 390 px i desktop)

| Sprawdzenie | Oczekiwane |
|---|---|
| `/` | landing (hero „Zbudujmy kapliczkę na Morasku”) |
| `/pomoc` | ten sam landing, adres w pasku zostaje `/pomoc` |
| `/wplac`, `/talenty`, `/panel` | przekierowanie na `/` |
| `/prywatnosc` | klauzula, link „Wróć do formularza” działa |
| Wysłanie pustego formularza | błędy przy polach, fokus na pierwszym |
| Poprawne zgłoszenie z „Pomogę finansowo” i wiadomością | ekran podziękowania; w terminalu A `RECEIVED` z `financial: true`, `message`, `consentVersion` |
| Zgłoszenie z błędnym sekretem (restart B z `SIGNUP_WEBHOOK_SECRET=zly`) | komunikat z adresem `kontakt@kapliczkamorasko.pl` |
| Lighthouse (Chrome DevTools, mobile) | Accessibility ≥ 95, Performance ≥ 85 |

- [ ] **Step 4: Commit**

```bash
git add scripts/mock-webhook.mjs package.json
git commit -m "Atrapa webhooka do lokalnej próby generalnej"
```

---

## Wdrożenie etapu 1 (W1–W8)

Kroki W1–W4 można zacząć od razu, równolegle z zadaniami 1–6. Kroki z dopiskiem **[parafia]** wymagają kont lub decyzji parafii.

### W1. Arkusz i skrypt [parafia]
- [ ] Na koncie Google parafii: arkusz „Kapliczka – zgłoszenia” i skrypt według `docs/zgloszenia/README.md` (po zadaniu 3).
- [ ] Właściwości: `SECRET` (`openssl rand -hex 32`), `SEND_CONFIRMATION=tak`, `REPLY_TO=kontakt@kapliczkamorasko.pl`, `NOTIFY_EMAILS=<koordynatorzy>`.
- [ ] Wdrożenie jako aplikacja internetowa („Wykonaj jako: Ja”, „Dostęp: Każdy”), adres `/exec` zapisany w menedżerze haseł.
- [ ] Wyzwalacz `dailyDigest`, test `testSignup`, usunięcie wiersza testowego.
- [ ] Drugi arkusz „Kapliczka – zgłoszenia TEST” z osobnym skryptem i sekretem, do wdrożeń podglądowych.

### W2. Skrzynka kontakt@ [parafia, decyzja D3]
- [ ] Załóż skrzynkę `kontakt@kapliczkamorasko.pl` u wybranego dostawcy.
- [ ] W DNS home.pl dodaj rekordy MX, SPF (`TXT v=spf1 include:<dostawca> ~all`), DKIM (od dostawcy) i DMARC (`_dmarc TXT v=DMARC1; p=none; rua=mailto:kontakt@kapliczkamorasko.pl`).
- [ ] Test: mail z Gmaila na `kontakt@` i odpowiedź; nie może trafić do spamu.

### W3. Projekt na Vercelu
- [ ] Import repo `pkarolak/shrine-funding`, framework Next.js, gałąź produkcyjna `main`.
- [ ] Zmienne **Production**: `SITE_MODE=zapowiedz`, `SIGNUP_WEBHOOK_URL`, `SIGNUP_WEBHOOK_SECRET` (arkusz właściwy).
- [ ] Zmienne **Preview**: `SITE_MODE=zapowiedz`, webhook i sekret arkusza TEST.
- [ ] Wdrożenie, a potem lista z zadania 6, krok 3, na adresie `*.vercel.app` z arkuszem TEST.

### W4. Domena
- [ ] Vercel → Project → Settings → Domains: dodaj `kapliczkamorasko.pl` (Production) i `www.kapliczkamorasko.pl` (przekierowanie 308 na wersję bez `www`).
- [ ] home.pl → DNS domeny: rekord **A** dla `@` i **CNAME** dla `www` z wartościami, które pokaże Vercel (nie wpisuj ich z pamięci). TTL 3600.
- [ ] Czekaj, aż Vercel pokaże „Valid Configuration” i wyda certyfikat SSL (zwykle do godziny).
- [ ] W home.pl włącz automatyczne odnawianie domeny: kod QR na papierze zależy od niej na lata.

### W5. Klauzula [parafia]
- [ ] Wpisz e-mail inspektora ochrony danych Archidiecezji Poznańskiej w `src/app/(zapowiedz)/prywatnosc/page.tsx` w miejsce `<mark>[…]</mark>` i podbij `consentVersion` (np. `2026-12-23.1`). Commit „Klauzula: kontakt do IOD”.
- [ ] Proboszcz czyta klauzulę i zgody przed startem.

### W6. Testy na produkcji (po W1–W5)
- [ ] `https://kapliczkamorasko.pl`, `https://www.kapliczkamorasko.pl` (przekierowanie) i `https://kapliczkamorasko.pl/pomoc` działają z kłódką SSL.
- [ ] Wydrukowana kartka: skan kodu QR iPhone'em (aparat) i Androidem (aparat i Google Lens) otwiera formularz.
- [ ] Prawdziwe zgłoszenie testowe: wiersz w arkuszu, mail potwierdzający z numerem konta, odpowiedź trafia na `kontakt@`. Następnego dnia przychodzi podsumowanie. Usuń wiersz.
- [ ] Podgląd linku: wklej adres w Messengerze lub WhatsAppie, ma pojawić się rycina i tytuł. Do sprawdzenia też [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
- [ ] Vercel → Logs: brak `[signup] storing submission failed`.

### W7. Start
- [ ] Dopiero po zielonym W6: kartki do druku i rozdania, ogłoszenie parafialne, post na Facebooku parafii, link na parafiamorasko.pl.

### W8. Wycofanie w razie problemów
- Błąd w nowej wersji: Vercel → Deployments → poprzednie wdrożenie → **Instant Rollback**.
- Arkusz lub skrypt nie działa: formularz pokazuje komunikat z `kontakt@`, więc nic nie ginie po cichu. Napraw skrypt (nowa wersja wdrożenia, ten sam `/exec`).
- Spam w arkuszu: dodaj Cloudflare Turnstile do formularza (osobne małe zadanie) albo regułę limitu w Vercel Firewall.

## Obsługa po starcie

| Co | Kto | Jak często |
|---|---|---|
| Podsumowanie nowych zgłoszeń, kontakt z osobami | koordynatorzy | codziennie (mail), odpowiedź do 7 dni |
| Prośby o usunięcie danych | koordynator | od razu: skasować wiersz, potwierdzić mailem |
| Logi Vercel (`[signup]`) i limit maili Apps Script | opiekun techniczny | raz w tygodniu |
| Zmiana treści zgód lub klauzuli | opiekun techniczny | podbić `consentVersion` przy każdej zmianie |
| Usunięcie danych zgłoszeń | proboszcz i koordynator | do 31.12.2027 (przypomnienie w kalendarzu) |

---

# ETAP 2 — Pełna strona

**Cel:** zastąpić wersję pokazową prawdziwą stroną zbiórki: wpłaty, kronika budowy z prawdziwą historią i działająca giełda talentów. **Termin:** start przed rozpoczęciem prac na wiosnę (propozycja: połowa lutego 2027), a kronika na bieżąco do poświęcenia 9.05.2027 i jubileuszu 27.06.2027.

Etap 2 składa się z trzech niezależnych podsystemów. Zgodnie z zasadą „jeden plan na podsystem” każdy dostanie osobny, szczegółowy plan z kodem po podjęciu decyzji P1–P5. Poniżej są architektura, zakres, kolejność i kryteria odbioru każdego z nich.

## Decyzje do podjęcia

| # | Decyzja | Rekomendacja | Alternatywy |
|---|---|---|---|
| P1 | Gdzie parafia edytuje treści (kronika, stan zbiórki, talenty) | **Sanity**: gotowy panel w przeglądarce (także na telefonie), zdjęcia z CDN, darmowy plan wystarczy dla kilku redaktorów (limit miejsc do potwierdzenia przy zakładaniu). Panel pod `/studio` w tej samej aplikacji. | Postgres i własny panel według specyfikacji z 14.12: więcej kodu, logowania i utrzymania. Treści w repo (Markdown): każda zmiana przez programistę. |
| P2 | Gdzie trzymać dane osobowe (autorzy talentów, zapytania) | **Arkusz parafii** jak przy zgłoszeniach. W Sanity tylko to, co publiczne (imię, inicjał nazwiska, obszar). | Prywatny zbiór danych w Sanity (wtedy trzeba dopisać Sanity do klauzuli jako podmiot przetwarzający). |
| P3 | Wpłaty online | **Najpierw** przelew i QR (już jest) plus stan zbiórki aktualizowany przez skarbnika. **Potem**, jeśli parafia podpisze umowę, bramka BLIK i przelewy online (Przelewy24, PayU, Tpay albo Stripe). | Tylko zrzutka.pl jako link zewnętrzny (bez umowy, ale wpłaty idą przez obcą platformę i jej regulamin). |
| P4 | Jak działa giełda talentów na start | **Katalog prowadzony przez koordynatorów**: oferty powstają z rozmów z osobami, które zaznaczyły „giełda talentów”, a zapytania „Chcę skorzystać” trafiają do koordynatorów, którzy łączą ludzi. | Samodzielne zgłaszanie z moderacją (w specyfikacji: logowanie linkiem e-mail) jako drugi krok, gdy katalog się rozrośnie. |
| P5 | Newsletter (wieści o postępach) | Na start **ręczna wysyłka** z `kontakt@` (lista z kolumny „Wieści” w arkuszu, adresaci w UDW). Przy liście powyżej ok. 100 osób przejście na Brevo (darmowo do 300 maili dziennie). | Brevo od początku, z importem listy i linkiem wypisu. |

## 2A. Fundament treści (CMS) i porządki po wersji pokazowej

**Zakres:**
- Sanity: projekt `kapliczka-morasko`, zbiór `production`, schematy:
  - `campaign` (singleton): `goal`, `raised`, `donors`, `updatedAt` (data stanu „na dzień”);
  - `budgetItem`: `label`, `amount`, `order`;
  - `milestone`: `label`, `date` (tekst), `done`, `order`;
  - `post`: `title`, `slug`, `date`, `cover` z `alt`, `excerpt`, `body` (Portable Text ze zdjęciami), `milestone` (odnośnik, opcjonalny), `gallery`;
  - `talent` (patrz 2C);
  - `settings`: `bankAccount`, `transferTitle`, `fundraiserUrl` (puste = ukryj).
- Studio pod `/studio` (`next-sanity`), dostęp tylko dla zaproszonych kont parafii.
- Warstwa danych `src/lib/content.ts` (tylko serwer) z funkcjami `getCampaign()`, `getPosts()`, `getPost(slug)`, `getMilestones()`, `getBudget()`, `getTalents()`, `getTalent(code)`. Strony importują tylko z niej, nie z `src/lib/data.ts`.
- Odświeżanie: webhook Sanity → route handler `/api/revalidate` (sekret w nagłówku) → odświeżenie tagów cache. Przed implementacją przeczytać `node_modules/next/dist/docs/` o `cacheComponents`, `"use cache"`, `cacheTag` i `revalidateTag` w wersji 16.5.
- Usunięcie wersji pokazowej: dane przykładowe z `src/lib/data.ts` (talenty, wpisy, kwoty) przenoszone do Sanity tylko, jeśli są prawdziwe, a reszta kasowana; `src/lib/demo-store.ts`, `src/components/add-talent-flow.tsx`, `src/components/admin-preview.tsx`, `/panel` i `/talenty/dodaj` usunięte.
- Testy: Vitest dla mapowania danych z CMS (np. wyliczenie paska postępu, formatowanie kwot); smoke test Playwright (strona główna, `/postepy`, `/wplac`) na wdrożeniu podglądowym.

**Kryterium odbioru:** proboszcz albo koordynator zmienia w Studio kwotę „zebrano” z telefonu i w ciągu minuty widzi ją na stronie głównej. W kodzie nie ma żadnych danych przykładowych.

## 2B. Wpłaty

**Krok 1 (razem z 2A): przelew tradycyjny bez umowy z operatorem.**
- `/wplac`: dane z `settings`, kopiowanie pól, kod QR w standardzie ZBP (już jest, `zbpPayload`) z prawdziwym numerem. Test jednostkowy `zbpPayload`: format `|PL|<26 cyfr>|<grosze 6 cyfr>|<odbiorca ≤20>|<tytuł ≤32>|||`, sprawdzony skanem w 2–3 aplikacjach banków (PKO, mBank, Pekao).
- Zakładka BLIK ukryta do czasu podpięcia bramki; zrzutka widoczna tylko przy niepustym `fundraiserUrl`.
- Pasek postępu z `campaign.raised` i dopiskiem „stan na <data>”. Skarbnik aktualizuje kwotę z wyciągu, np. co tydzień.
- Uwaga do sprawdzenia z kurią lub księgową: potwierdzenia darowizn dla darczyńców, którzy chcą je odliczyć od dochodu (wystarcza potwierdzenie przelewu z tytułem, ale warto, żeby parafia to potwierdziła i podała na stronie).

**Krok 2 (opcjonalny, po umowie): płatności online.**
- Wymaga od parafii: umowy z operatorem (parafia jako kościelna osoba prawna: NIP, REGON, dekret erekcyjny, pełnomocnictwo proboszcza), weryfikacji konta i zaakceptowania prowizji (zwykle 1–2% wpłaty). Na to trzeba zarezerwować 2–6 tygodni.
- Architektura niezależna od operatora: `src/lib/payments/provider.ts` z interfejsem `createPayment({ amount, title, email? }) → { redirectUrl, externalId }` i `verifyNotification(request) → { externalId, status, amount }`; server action na `/wplac` tworzy płatność i przekierowuje; route handler `/api/platnosci/powiadomienie` weryfikuje podpis, zapisuje dokument `donation` (kwota, data, status, bez danych osobowych) idempotentnie po `externalId` i odświeża pasek.
- Pasek postępu: `raised` z CMS (przelewy i taca) + suma wpłat online.
- Testy: weryfikacja podpisu na przykładowych powiadomieniach z dokumentacji operatora, idempotencja (to samo powiadomienie dwa razy = jedna wpłata), E2E w trybie sandbox operatora.
- Klauzula: dopisać operatora płatności i cel „obsługa wpłat online”, a potem podbić `consentVersion`.

**Kryterium odbioru:** kod QR z `/wplac` wypełnia przelew w aplikacji banku poprawnym numerem, kwotą i tytułem. W kroku 2 wpłata BLIK-iem w sandboxie pojawia się w pasku bez ręcznej akcji.

## 2C. Giełda talentów

**Zasady do spisania z proboszczem (strona `/talenty/zasady`, regulamin):**
- Kto może: dorośli parafianie i ich bliscy; osoby niepełnoletnie (np. młodzież KSM) tylko za zgodą rodzica i pod opieką dorosłego.
- Co można: drobne usługi i rzeczy z kategorii katalogu (ogród, nauka, rękodzieło, pomoc w domu, muzyka, kuchnia, transport). Czego nie można: usług wymagających uprawnień (elektryka, gaz, usługi medyczne, prawne), sprzedaży alkoholu, niczego, co parafia uzna za niestosowne.
- Rozliczenie: żadnych pieniędzy między osobami. Korzystający wpłaca **dobrowolny datek** na konto parafii z kodem talentu w tytule (np. „Na Kapliczkę Matki Bożej TAL-007”). Kwota przy ofercie jest sugestią, nie ceną.
- Odpowiedzialność: parafia tylko kojarzy osoby i nie jest stroną umowy między nimi.
- Prywatność: publicznie widać imię, inicjał nazwiska i obszar (np. „Morasko”, „Radojewo”). Kontakt idzie przez koordynatorów. Autor może w każdej chwili wycofać ofertę.

**Przebieg (wariant P4, rekomendowany):**
1. Koordynator dzwoni do osób z „Giełda talentów = TAK” w arkuszu, uzgadnia opis, kategorię, sugerowany datek i zgodę na publikację.
2. Koordynator dodaje talent w Studio (`talent`: `code` TAL-001…, `title`, `category`, `summary`, `description`, `authorDisplay`, `area`, `suggested`, `unit`, `form`, `spots?`, `status`: `opublikowany` / `wstrzymany` / `zakończony`, `raised`). Kontakt do autora zostaje w arkuszu.
3. Na stronie: katalog z filtrami (już jest), karta talentu z formularzem „Chcę skorzystać” (imię, e-mail lub telefon, wiadomość, zgoda). Server action wysyła zapytanie przez Apps Script do nowej zakładki „Zapytania” w arkuszu i mailem do koordynatorów (ten sam mechanizm i sekret co zgłoszenia, nowe pole `type: "inquiry"`).
4. Koordynator łączy osoby (telefon lub mail), a po wykonaniu usługi przypomina o datku z kodem.
5. Skarbnik raz w miesiącu przypisuje wpłaty z kodem TAL-xxx z wyciągu i aktualizuje `raised` przy talencie. Na karcie pojawia się „ten talent przyniósł już X zł” (ukryte przy 0 zł, już tak działa).

**Kod:** schemat `talent` w Sanity; `getTalents()` i `getTalent(code)` w `src/lib/content.ts`; `submitInquiry` (server action z walidacją jak `parseSignup`, honeypot, minimalny czas wypełnienia); rozszerzenie `apps-script.gs` o zakładkę „Zapytania” i podsumowanie zapytań w `dailyDigest`; strona zasad; aktualizacja klauzuli (nowe cele: publikacja oferty, obsługa zapytań) i `consentVersion`. Testy: walidacja zapytania, routing kodów (nieistniejący kod → 404), E2E zapytania na podglądzie z arkuszem TEST.

**Później (opcjonalnie):** samodzielne zgłaszanie talentu przez formularz (dokument w Sanity ze statusem `do moderacji`, zatwierdzanie w Studio); automatyczne przekazywanie zapytań autorowi bez pośrednictwa koordynatora.

**Kryterium odbioru:** zapytanie z karty talentu na telefonie w ciągu doby trafia do koordynatora (arkusz i mail), a dane autora nigdzie nie są publiczne.

## 2D. Kronika budowy — prawdziwa historia

To głównie praca redakcyjna, a kod (schemat `post` i `milestone`, strony `/postepy`) powstaje w 2A. Obecne wpisy w `src/lib/data.ts` są przykładowe (np. pielgrzymka, start zbiórki 8 listopada) i nie mogą trafić na produkcję bez potwierdzenia parafii.

**Do zebrania od parafii przed startem:**
- Prawdziwa geneza: skąd pomysł, kto go zgłosił, decyzja proboszcza i rady parafialnej, daty.
- Projekt: rycina kapliczki, wymiary, kto wykona figurę i postument, budżet (aktualne kwoty zamiast szacunków z `budget`).
- Miejsce: zgoda zarządcy cmentarza i formalności budowlane. Do sprawdzenia w starostwie lub urzędzie miasta, czy kapliczka tej wielkości wymaga zgłoszenia.
- Harmonogram z realnymi datami: zamówienie figury, fundamenty, murowanie, elektryka, ustawienie figury, poświęcenie 9.05.2027.
- Zdjęcia: wyznaczona osoba robi zdjęcia przy każdym etapie (zgoda osób widocznych na zdjęciach).

**Plan wpisów na start:** 1) „Skąd pomysł na kapliczkę”, 2) „Jak będzie wyglądać” (rycina, figura), 3) „Ruszyły zapisy” (kolęda, kartki, liczba zgłoszeń), 4) „Na co zbieramy” (budżet). Potem jeden wpis na każdy etap prac. Każdy wpis może być kamieniem milowym na osi postępu.

**Wieści do subskrybentów:** po każdym ważniejszym wpisie koordynator wysyła krótkie podsumowanie z linkiem do adresów z kolumny „Wieści” (wariant P5).

**Kryterium odbioru:** na produkcji co najmniej cztery prawdziwe wpisy ze zdjęciami, oś etapów z prawdziwymi datami i zero treści przykładowych.

## 2E. Przełączenie na pełną stronę

- [ ] Klauzula informacyjna rozszerzona o nowe cele i podmioty (Sanity, jeśli trzyma dane osobowe; operator płatności; dostawca poczty), `consentVersion` podbita, przeczytana przez proboszcza.
- [ ] Strona `/talenty/zasady` zatwierdzona.
- [ ] Formularz newslettera w stopce pełnej strony (`newsletter-form.tsx`) podpięty pod ten sam zapis co landing (dziś jest pokazowy).
- [ ] `/pomoc` (kartka) nadal prowadzi do formularza zgłoszeń, a w pełnym trybie dodatkowo do sekcji wpłat (link na landingu).
- [ ] Na podglądzie z arkuszem TEST: pełna lista E2E (wpłata i QR, zapytanie o talent, kronika, zapis na wieści, `/pomoc`).
- [ ] Vercel: usuń `SITE_MODE` z Production, potem Redeploy. W razie problemów ustaw `SITE_MODE=zapowiedz` z powrotem i zrób Redeploy (to rollback).
- [ ] Ogłoszenie w parafii i na Facebooku.

## Harmonogram (propozycja, Europe/Warsaw)

| Kiedy | Co |
|---|---|
| 22–23.12.2026 | Etap 1: zadania 1–6, W1–W5 równolegle |
| przed rozdaniem kartek | W6 i W7: testy na produkcji, druk i rozdawanie kartek |
| do 10.01.2027 | Decyzje P1–P5, zbieranie treści kroniki (2D), spisanie zasad giełdy z proboszczem |
| 11–24.01.2027 | 2A (CMS i porządki) i 2B krok 1 (prawdziwy przelew i QR); osobny szczegółowy plan |
| 25.01–7.02.2027 | 2C (giełda talentów), pierwsze talenty od koordynatorów |
| ok. 10.02.2027 | 2E: start pełnej strony |
| luty–marzec 2027 | 2B krok 2 (płatności online), jeśli parafia podpisze umowę |
| marzec–maj 2027 | Kronika na bieżąco przy pracach, poświęcenie 9.05.2027, potem jubileusz 27.06.2027 |

## Ryzyka

| Ryzyko | Skutek | Zapobieganie |
|---|---|---|
| DNS lub skrzynka nie są gotowe, a kartki już krążą | kod QR prowadzi donikąd, maile wracają | kartki do rozdania dopiero po W6 |
| Domena wygaśnie | martwe kody QR na wszystkich kartkach | automatyczne odnawianie, przypomnienie przed 21.12.2027 |
| Dzienny limit maili Apps Script (100 dla zwykłego Gmaila) | brak potwierdzeń przy dużym napływie | podsumowanie raz dziennie zamiast maila na zgłoszenie; przy ponad 80 zgłoszeniach dziennie wyłączyć `SEND_CONFIRMATION` na ten dzień |
| Arkusz udostępniony „każdemu z linkiem” | wyciek danych osobowych | udostępnianie tylko imiennie (README), przegląd dostępu raz w miesiącu |
| Spam przez formularz | śmieci w arkuszu, zużyty limit maili | honeypot i minimalny czas (są), w razie potrzeby Turnstile |
| Warunki planu Hobby na Vercelu | konieczność zmiany planu | decyzja D2 przed etapem 2 |
| Treści pokazowe trafią na produkcję | nieprawdziwe informacje o zbiórce | kryterium odbioru 2A i 2D: zero danych przykładowych |
