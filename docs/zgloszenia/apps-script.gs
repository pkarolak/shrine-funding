/**
 * Zapisuje zgłoszenia z landingu, talenty i zapytania do arkusza Google, tworzy szkice talentów w Sanity i wysyła maile.
 * Instrukcja wdrożenia: docs/zgloszenia/README.md
 *
 * Właściwości skryptu (Ustawienia projektu → Właściwości skryptu):
 *   SECRET                – ten sam ciąg co SIGNUP_WEBHOOK_SECRET na Vercelu
 *   SEND_CONFIRMATION     – "tak", jeśli zgłaszający ma dostać e-mail z potwierdzeniem
 *   FROM_EMAIL            – adres nadawcy; musi być dodany w Gmailu w „Wyślij pocztę jako”
 *   REPLY_TO              – adres, na który trafiają odpowiedzi na potwierdzenia
 *   NOTIFY_EMAILS         – adresy koordynatorów po przecinku (talenty do sprawdzenia, zapytania, dzienne podsumowanie)
 *   SANITY_PROJECT_ID     – identyfikator projektu Sanity
 *   SANITY_TOKEN          – token Sanity z rolą Editor; służy tylko do tworzenia szkiców
 * Ustawia je skrypt: DIGEST_ROW, DIGEST_TALENT_ROW, DIGEST_INQUIRY_ROW, TALENT_NUMBER, PHOTO_FOLDER_ID.
 */

const SHEET_NAME = "Zgłoszenia";

const COLUMNS = [
  ["submittedAt", "Data zgłoszenia"],
  ["firstName", "Imię"],
  ["lastName", "Nazwisko"],
  ["email", "E-mail"],
  ["phone", "Telefon"],
  ["build", "Budowa"],
  ["buildTasks", "Przy czym pomoże"],
  ["talents", "Giełda talentów"],
  ["talent", "Talent"],
  ["newsletter", "Wieści o postępach"],
  ["financial", "Pomoc finansowa"],
  ["message", "Wiadomość"],
  ["consentData", "Zgoda na przetwarzanie danych"],
  ["consentContact", "Zgoda na kontakt"],
  ["consentVersion", "Wersja klauzuli"],
];

const TALENTS_TAB = "Talenty";

const TALENT_COLUMNS = [
  ["code", "Kod"],
  ["submittedAt", "Data zgłoszenia"],
  ["title", "Talent"],
  ["category", "Kategoria"],
  ["description", "Opis"],
  ["suggested", "Sugerowany datek"],
  ["unit", "Za co"],
  ["repeat", "Jak często"],
  ["area", "Gdzie"],
  ["firstName", "Imię"],
  ["lastName", "Nazwisko"],
  ["email", "E-mail"],
  ["phone", "Telefon"],
  ["photoUrl", "Zdjęcie"],
  ["draft", "Szkic w panelu"],
  ["publishedAt", "Autor powiadomiony o publikacji"],
  ["adult", "Pełnoletni"],
  ["consentData", "Zgoda na przetwarzanie danych"],
  ["consentPublish", "Zgoda na publikację"],
  ["consentVersion", "Wersja klauzuli"],
];

const INQUIRIES_TAB = "Zapytania";

const INQUIRY_COLUMNS = [
  ["submittedAt", "Data zapytania"],
  ["code", "Kod talentu"],
  ["title", "Talent"],
  ["name", "Imię"],
  ["email", "E-mail"],
  ["phone", "Telefon"],
  ["message", "Wiadomość"],
  ["consentShare", "Zgoda na przekazanie danych"],
  ["consentVersion", "Wersja klauzuli"],
];

const REPEAT_LABELS = { once: "jednorazowo", many: "wielokrotnie" };

const TASK_LABELS = {
  fundamenty: "fundamenty",
  murowanie: "murowanie",
  elektryka: "elektryka",
  inne: "gdzie trzeba",
};

const ACCOUNT = "22 1020 4027 0000 1902 1266 5271";
const TRANSFER_TITLE = "Na Kapliczkę Matki Bożej";
const SITE_URL = "https://kapliczkamorasko.pl";

const FONT = "font-family:Inter,'Helvetica Neue',Helvetica,Arial,sans-serif;";

/** No kind means a sign-up from the landing page. */
const HANDLERS = { signup: addSignup, talent: addTalent, inquiry: addInquiry, published: notifyPublished };

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: "bad json" });
  }
  if (!data.secret || data.secret !== property("SECRET")) {
    return json({ ok: false, error: "unauthorized" });
  }
  const handler = HANDLERS[data.kind || "signup"];
  if (!handler) return json({ ok: false, error: "unknown kind" });
  try {
    return json(handler(data));
  } catch (err) {
    console.error(data.kind || "signup", err);
    return json({ ok: false, error: String(err) });
  }
}

function addSignup(data) {
  withLock(() => appendData(SHEET_NAME, COLUMNS, data));
  if (property("SEND_CONFIRMATION") === "tak") attempt("confirmation e-mail", () => sendConfirmation(data));
  return { ok: true };
}

/** The row comes first; a failed photo, draft or e-mail never loses the submission. */
function addTalent(data) {
  withLock(() => {
    data.code = nextTalentCode();
    appendData(TALENTS_TAB, TALENT_COLUMNS, data);
  });

  const problems = [];
  let photo = null;
  if (data.photo) {
    const saved = attempt("photo", () => {
      photo = Utilities.newBlob(Utilities.base64Decode(data.photo), "image/jpeg", data.code + ".jpg");
      setTalentCell(data.code, "photoUrl", photoFolder().createFile(photo).getUrl());
    });
    if (!saved) problems.push(photo ? "Zdjęcia nie udało się zapisać na Dysku. Jest tylko w załączniku tej wiadomości." : "Zdjęcia nie udało się odczytać. Poproś o nie autora.");
  }
  const drafted = attempt("draft", () => createDraft(data));
  if (!drafted) problems.push("Szkicu nie udało się utworzyć w panelu. Skrypt spróbuje ponownie przy dziennym podsumowaniu.");
  attempt("moderator e-mail", () => notifyModerators(data, photo, problems, drafted));
  return { ok: true, code: data.code };
}

function addInquiry(data) {
  withLock(() => appendData(INQUIRIES_TAB, INQUIRY_COLUMNS, data));
  const talent = findTalent(data.code);
  const facts = [["Talent", data.title + " (" + data.code + ")"], ["Imię", data.name], ["E-mail", data.email], ["Telefon", data.phone], ["Wiadomość", data.message]];
  const payUrl = SITE_URL + "/wplac?kod=" + encodeURIComponent(data.code) + "&kwota=" + encodeURIComponent(data.suggested);

  const told =
    talent &&
    attempt("author e-mail", () =>
      sendMail({
        to: talent.email,
        replyTo: data.email,
        subject: "Ktoś chce skorzystać z Twojego talentu – " + data.title,
        heading: "Szczęść Boże, " + talent.firstName + "!",
        intro: "Ktoś chce skorzystać z Twojego talentu. Odpowiedz na tę wiadomość, a trafi prosto do tej osoby.",
        facts: facts,
        outro: "Po wykonanej usłudze przekaż tej osobie link do wpłaty datku. Kod talentu jest już wpisany w tytule przelewu.",
        button: ["Link do wpłaty", payUrl],
      }),
    );
  if (property("NOTIFY_EMAILS")) {
    attempt("coordinator e-mail", () =>
      sendMail({
        to: property("NOTIFY_EMAILS"),
        replyTo: data.email,
        subject: "Zapytanie o talent " + data.code + " – " + data.title,
        heading: "Nowe zapytanie o talent",
        intro: told
          ? "Autor dostał tę samą wiadomość i powinien się odezwać."
          : "Uwaga: autor nie dostał tej wiadomości. Przekaż mu ją i sprawdź jego adres w zakładce „" + TALENTS_TAB + "”.",
        facts: facts,
      }),
    );
  }
  return { ok: true };
}

/** Sanity reports every publication and repeats failed calls; the author hears about the first one only.
    The mail goes out without the lock, so sign-ups never wait for Gmail. */
function notifyPublished(data) {
  const talent = withLock(() => {
    const found = findTalent(data.code);
    if (found && !found.publishedAt) setTalentCell(data.code, "publishedAt", new Date());
    return found;
  });
  if (!talent) return { ok: true, skipped: "unknown code" };
  if (talent.publishedAt) return { ok: true, skipped: "already notified" };
  try {
    sendMail({
      to: talent.email,
      replyTo: property("REPLY_TO"),
      subject: "Twój talent jest już w giełdzie – " + talent.title,
      heading: "Szczęść Boże, " + talent.firstName + "!",
      intro: "Dziękujemy. Twój talent „" + talent.title + "” jest już na stronie. Gdy ktoś zechce skorzystać, dostaniesz e-mail z jego kontaktem i umówicie się bezpośrednio.",
      outro: "Chcesz coś zmienić albo wstrzymać ofertę? Odpowiedz na tę wiadomość.",
      button: ["Zobacz swoją ofertę", SITE_URL + "/talenty/" + data.code],
    });
  } catch (err) {
    setTalentCell(data.code, "publishedAt", "");
    throw err;
  }
  return { ok: true };
}

function notifyModerators(data, photo, problems, drafted) {
  const to = property("NOTIFY_EMAILS");
  if (!to) return;
  sendMail({
    to: to,
    replyTo: data.email,
    subject: "Talent do sprawdzenia: " + data.title + " (" + data.code + ")",
    heading: "Nowy talent do sprawdzenia",
    intro: problems.concat(
      "Sprawdź opis, popraw go w razie potrzeby i kliknij „Publikuj”. Do tego czasu nikt nie widzi oferty na stronie." +
        (photo ? " Zdjęcie jest w załączniku: przed publikacją dodaj je do szkicu." : "") +
        " Odpowiedź na tę wiadomość trafi do autora.",
    ).join(" "),
    facts: [
      ["Talent", data.title],
      ["Kategoria", data.category],
      ["Opis", data.description],
      ["Sugerowany datek", data.suggested + " zł " + data.unit + ", " + REPEAT_LABELS[data.repeat]],
      ["Gdzie", data.area],
      ["Autor", data.firstName + " " + data.lastName],
      ["E-mail", data.email],
      ["Telefon", data.phone],
    ],
    button: drafted ? ["Otwórz szkic w panelu", SITE_URL + "/studio/intent/edit/id=" + draftId(data.code) + ";type=talent"] : null,
    attachments: photo ? [photo] : [],
  });
}

/** Only what may become public: no surname, e-mail or phone. */
function createDraft(data) {
  const projectId = property("SANITY_PROJECT_ID");
  const token = property("SANITY_TOKEN");
  if (!projectId || !token) throw new Error("SANITY_PROJECT_ID or SANITY_TOKEN missing");
  const res = UrlFetchApp.fetch("https://" + projectId + ".api.sanity.io/v2026-12-01/data/mutate/production", {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + token },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      mutations: [
        {
          createIfNotExists: {
            _id: "drafts." + draftId(data.code),
            _type: "talent",
            code: data.code,
            title: String(data.title),
            category: data.category,
            description: String(data.description),
            suggested: Number(data.suggested),
            unit: String(data.unit),
            repeat: data.repeat,
            area: String(data.area),
            author: data.firstName + " " + String(data.lastName).charAt(0).toUpperCase() + ".",
            paused: false,
          },
        },
      ],
    }),
  });
  if (res.getResponseCode() !== 200) throw new Error("Sanity " + res.getResponseCode() + ": " + res.getContentText().slice(0, 300));
  setTalentCell(data.code, "draft", "TAK");
}

/** Drafts that failed earlier, e.g. when Sanity was down or its token expired. */
function retryDrafts() {
  const repeatValue = (label) => Object.keys(REPEAT_LABELS).find((key) => REPEAT_LABELS[key] === label);
  rowsAfter(TALENTS_TAB, TALENT_COLUMNS, 1)
    .filter((talent) => talent.code && talent.draft !== "TAK")
    .forEach((talent) => attempt("draft " + talent.code, () => createDraft(Object.assign(talent, { repeat: repeatValue(talent.repeat) }))));
}

function draftId(code) {
  return "talent-" + code.toLowerCase();
}

/** Counts on after deleted rows, so an old transfer title never points at a new talent. */
function nextTalentCode() {
  const used = rowsAfter(TALENTS_TAB, TALENT_COLUMNS, 1).map((talent) => Number(String(talent.code).replace(/\D/g, "")) || 0);
  const next = Math.max(Number(property("TALENT_NUMBER")) || 0, ...used) + 1;
  PropertiesService.getScriptProperties().setProperty("TALENT_NUMBER", String(next));
  return "TAL-" + String(next).padStart(3, "0");
}

function photoFolder() {
  const id = property("PHOTO_FOLDER_ID");
  if (id) return DriveApp.getFolderById(id);
  const folder = DriveApp.createFolder("Kapliczka – zdjęcia talentów");
  PropertiesService.getScriptProperties().setProperty("PHOTO_FOLDER_ID", folder.getId());
  return folder;
}

function property(name) {
  return PropertiesService.getScriptProperties().getProperty(name);
}

function withLock(work) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const result = work();
    // the next holder of the lock must see these rows
    SpreadsheetApp.flush();
    return result;
  } finally {
    lock.releaseLock();
  }
}

/** Runs a step that must not undo what is already saved; returns whether it worked. */
function attempt(what, work) {
  try {
    work();
    return true;
  } catch (err) {
    console.error(what + " failed", err);
    return false;
  }
}

function getTab(name, columns) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(name);
  if (!sheet) {
    sheet = book.insertSheet(name);
    sheet.appendRow(columns.map(([, header]) => header));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, columns.length).setFontWeight("bold");
  }
  return sheet;
}

function appendData(name, columns, data) {
  getTab(name, columns).appendRow(columns.map(([key]) => cell(key, data[key])));
}

/** Rows below the given one, as objects keyed like the columns. */
function rowsAfter(name, columns, last) {
  const sheet = getTab(name, columns);
  const count = sheet.getLastRow() - last;
  if (count <= 0) return [];
  return sheet.getRange(last + 1, 1, count, columns.length).getValues().map((row) => Object.fromEntries(columns.map(([key], i) => [key, row[i]])));
}

function findTalent(code) {
  return rowsAfter(TALENTS_TAB, TALENT_COLUMNS, 1).find((talent) => talent.code === code);
}

function setTalentCell(code, key, value) {
  const index = rowsAfter(TALENTS_TAB, TALENT_COLUMNS, 1).findIndex((talent) => talent.code === code);
  const column = TALENT_COLUMNS.findIndex(([k]) => k === key);
  if (index !== -1) getTab(TALENTS_TAB, TALENT_COLUMNS).getRange(index + 2, column + 1).setValue(value);
}

function cell(key, value) {
  if (key === "submittedAt") return value ? new Date(value) : new Date();
  if (key === "buildTasks") return (value || []).map((t) => TASK_LABELS[t] || t).join(", ");
  if (key === "repeat") return REPEAT_LABELS[value] || "";
  if (typeof value === "boolean") return value ? "TAK" : "";
  // a leading = + - @ would make Sheets evaluate the text as a formula
  const text = String(value == null ? "" : value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function sendConfirmation(data) {
  const ways = [];
  if (data.build) ways.push("pomoc przy budowie kapliczki");
  if (data.talents) ways.push("udział w giełdzie talentów");
  if (data.newsletter) ways.push("wieści o postępach prac");
  if (data.financial) ways.push("pomoc finansowa");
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
    htmlBody: confirmationHtml(data, ways),
  };
  const replyTo = props.getProperty("REPLY_TO");
  if (replyTo) message.replyTo = replyTo;
  send(message);
}

/** HTML version of the confirmation. */
function confirmationHtml(data, ways) {
  const text = FONT + "margin:0 0 20px;font-size:17px;line-height:1.6;color:#1a2036;";
  const label = FONT + "margin:0 0 8px;font-size:13px;line-height:1.5;font-weight:600;color:#6f5422;";
  const list = ways
    .map((way) => `<tr><td valign="top" style="${FONT}padding:0 10px 6px 0;font-size:17px;line-height:1.5;color:#8a6a2e;">✓</td><td style="${FONT}padding:0 0 6px;font-size:17px;line-height:1.5;color:#1a2036;">${escapeHtml(way)}</td></tr>`)
    .join("");
  const payment = data.financial
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;background:#f4efe6;border-left:3px solid #b8955a;"><tr><td style="padding:18px 14px;">
        <p style="${label}">Konto parafii</p>
        <p style="${FONT}margin:0 0 16px;font-size:16px;letter-spacing:-0.3px;line-height:1.5;font-weight:600;color:#1b2d5c;">${ACCOUNT}</p>
        <p style="${label}">Tytuł przelewu</p>
        <p style="${FONT}margin:0;font-size:17px;line-height:1.5;color:#1a2036;">${TRANSFER_TITLE}</p>
      </td></tr></table>`
    : "";
  return mailHtml(
    "Szczęść Boże, " + data.firstName + "!",
    `<p style="${text}">Dziękujemy za zgłoszenie. Zapisaliśmy:</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px;">${list}</table>
      <p style="${text}">Koordynatorzy odezwą się, gdy zaplanujemy pierwsze prace.</p>
      ${payment}
      <p style="${text}">Jeśli chcesz zmienić lub usunąć swoje dane, odpowiedz na tę wiadomość.</p>`,
  );
}

/** Message about a talent: heading, intro, facts, outro and one button, in plain text and HTML. */
function sendMail({ to, replyTo, subject, heading, intro, facts = [], outro = "", button = null, attachments = [] }) {
  const text = FONT + "margin:0 0 20px;font-size:17px;line-height:1.6;color:#1a2036;";
  const label = FONT + "margin:0 0 4px;font-size:13px;line-height:1.5;font-weight:600;color:#6f5422;";
  const value = FONT + "margin:0 0 16px;font-size:17px;line-height:1.5;color:#1a2036;";
  const filled = facts.filter(([, fact]) => fact);
  const factsHtml = filled.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;background:#f4efe6;border-left:3px solid #b8955a;"><tr><td style="padding:18px 18px 2px;">
        ${filled.map(([name, fact]) => `<p style="${label}">${escapeHtml(name)}</p><p style="${value}">${escapeHtml(fact).replace(/\n/g, "<br>")}</p>`).join("")}
      </td></tr></table>`
    : "";
  const buttonHtml = button
    ? `<p style="margin:0 0 24px;"><a href="${escapeHtml(button[1])}" style="${FONT}display:inline-block;padding:14px 24px;border-radius:999px;background:#1b2d5c;color:#faf7f1;font-size:16px;font-weight:600;text-decoration:none;">${escapeHtml(button[0])}</a></p>`
    : "";
  send({
    to: to,
    replyTo: replyTo,
    name: "Kapliczka Matki Bożej Gietrzwałdzkiej – Parafia Morasko",
    subject: subject,
    body: [heading, intro, filled.map(([name, fact]) => name + ": " + fact).join("\n"), outro, button ? button[0] + ": " + button[1] : ""].filter(Boolean).join("\n\n"),
    htmlBody: mailHtml(heading, `<p style="${text}">${escapeHtml(intro)}</p>${factsHtml}${outro ? `<p style="${text}">${escapeHtml(outro)}</p>` : ""}${buttonHtml}`),
    attachments: attachments,
  });
}

/** Frame of every message; tables and inline styles because mail clients ignore most CSS. */
function mailHtml(heading, content) {
  return `<!doctype html>
<html lang="pl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#ebe3d4;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ebe3d4;"><tr><td align="center" style="padding:24px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#faf7f1;">
    <tr><td style="background:#f4efe6;border-bottom:2px solid #b8955a;">
      <a href="${SITE_URL}"><img src="${SITE_URL}/opengraph-image.png" width="600" alt="Zbudujmy kapliczkę na Morasku" style="display:block;width:100%;height:auto;border:0;${FONT}font-size:22px;line-height:2;color:#1b2d5c;"></a>
    </td></tr>
    <tr><td style="padding:32px 28px 12px;">
      <h1 style="${FONT}margin:0 0 16px;font-size:26px;line-height:1.25;font-weight:600;color:#1b2d5c;">${escapeHtml(heading)}</h1>
      ${content}
    </td></tr>
    <tr><td style="background:#1b2d5c;padding:22px 28px;">
      <p style="${FONT}margin:0 0 6px;font-size:15px;line-height:1.5;color:#f4efe6;">Parafia pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku</p>
      <p style="${FONT}margin:0;font-size:15px;line-height:1.5;color:#dcc48f;"><a href="${SITE_URL}" style="color:#dcc48f;">kapliczkamorasko.pl</a> &nbsp;·&nbsp; <a href="${SITE_URL}/prywatnosc" style="color:#dcc48f;">Ochrona danych</a></p>
    </td></tr>
  </table>
</td></tr></table>
</body>
</html>`;
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Sends from FROM_EMAIL when it is a verified Gmail alias; otherwise from the account's own address, so no message is lost. */
function send(message) {
  const from = PropertiesService.getScriptProperties().getProperty("FROM_EMAIL");
  const options = { name: message.name || "Kapliczka na Morasku" };
  if (message.replyTo) options.replyTo = message.replyTo;
  if (message.htmlBody) options.htmlBody = message.htmlBody;
  if (message.attachments && message.attachments.length) options.attachments = message.attachments;
  if (from && hasAlias(from)) options.from = from;
  else if (from) console.warn("FROM_EMAIL is not a Gmail alias, sending from the account address: " + from);
  GmailApp.sendEmail(message.to, message.subject, message.body, options);
}

function hasAlias(address) {
  return GmailApp.getAliases().indexOf(address) !== -1;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run daily from a time-driven trigger; e-mails coordinators everything added since the previous run and retries failed drafts. */
function dailyDigest() {
  retryDrafts();
  const to = property("NOTIFY_EMAILS");
  if (!to) return;
  const kinds = [["build", "budowa"], ["talents", "talenty"], ["newsletter", "wieści"], ["financial", "wpłata"]];
  const sections = [
    {
      title: "Nowe zgłoszenia",
      tab: SHEET_NAME,
      columns: COLUMNS,
      marker: "DIGEST_ROW",
      line: (r) => r.firstName + " " + r.lastName + " – " + kinds.filter(([key]) => r[key] === "TAK").map(([, label]) => label).join(", ") + (r.message ? " (z wiadomością)" : ""),
    },
    {
      title: "Nowe talenty",
      tab: TALENTS_TAB,
      columns: TALENT_COLUMNS,
      marker: "DIGEST_TALENT_ROW",
      line: (r) => r.code + " " + r.title + " – " + r.firstName + " " + r.lastName + (r.publishedAt ? "" : " (do sprawdzenia)") + (r.draft === "TAK" ? "" : " (brak szkicu w panelu)"),
    },
    { title: "Nowe zapytania o talenty", tab: INQUIRIES_TAB, columns: INQUIRY_COLUMNS, marker: "DIGEST_INQUIRY_ROW", line: (r) => r.code + " " + r.title + " – " + r.name },
  ].map((section) => Object.assign(section, { rows: rowsAfter(section.tab, section.columns, Number(property(section.marker) || 1)) }));

  const added = sections.filter((section) => section.rows.length);
  if (!added.length) return;
  send({
    to: to,
    subject: "Kapliczka: nowe zgłoszenia (" + added.reduce((sum, section) => sum + section.rows.length, 0) + ")",
    body:
      added.map((section) => section.title + ":\n" + section.rows.map((r) => "• " + section.line(r)).join("\n")).join("\n\n") +
      "\n\nArkusz: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
  added.forEach((section) => {
    const last = Number(property(section.marker) || 1) + section.rows.length;
    PropertiesService.getScriptProperties().setProperty(section.marker, String(last));
  });
}

/** Manual check from the Apps Script editor: requires SECRET, REPLY_TO and SEND_CONFIRMATION=tak; appends a test row, sends the confirmation to REPLY_TO, and throws if FROM_EMAIL is not a usable alias or the post is not ok. */
function testSignup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SECRET")) {
    throw new Error("Brak właściwości SECRET. Ustaw ją w Ustawieniach projektu, zanim uruchomisz test.");
  }
  if (!props.getProperty("REPLY_TO")) {
    throw new Error("Brak właściwości REPLY_TO. Test wysyła potwierdzenie na ten adres.");
  }
  if (props.getProperty("SEND_CONFIRMATION") !== "tak") {
    throw new Error("Ustaw SEND_CONFIRMATION na „tak”, inaczej test nie wyśle potwierdzenia.");
  }
  const from = props.getProperty("FROM_EMAIL");
  if (from && !hasAlias(from)) {
    throw new Error("Adresu " + from + " nie ma w Gmailu w „Wyślij pocztę jako” albo nie został potwierdzony.");
  }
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
  const result = JSON.parse(res.getContent());
  if (result.ok !== true) {
    throw new Error("Test zgłoszenia nie powiódł się: " + (result.error || res.getContent()));
  }
  console.log(res.getContent());
}

/** Manual check from the Apps Script editor: adds a test talent; also asks for the Drive and external service permissions. */
function testTalent() {
  if (!property("NOTIFY_EMAILS")) throw new Error("Brak właściwości NOTIFY_EMAILS. Na te adresy przychodzą talenty do sprawdzenia.");
  photoFolder();
  const data = {
    submittedAt: new Date().toISOString(),
    title: "Test – do usunięcia",
    category: "Dom i ogród",
    description: "Próbny talent ze skryptu. Usuń szkic w panelu i wiersz w arkuszu.",
    suggested: 10,
    unit: "za próbę",
    repeat: "once",
    area: "Morasko",
    firstName: "Test",
    lastName: "Testowy",
    email: property("REPLY_TO") || property("NOTIFY_EMAILS").split(",")[0].trim(),
    adult: true,
    consentData: true,
    consentPublish: true,
    consentVersion: "test",
  };
  addTalent(data);
  if (findTalent(data.code).draft !== "TAK") {
    throw new Error("Wiersz " + data.code + " jest w arkuszu, ale szkic nie powstał. Sprawdź SANITY_PROJECT_ID i SANITY_TOKEN; szczegóły są w dzienniku wykonania.");
  }
  console.log("Gotowe: " + data.code);
}
