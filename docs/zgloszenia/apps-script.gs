/**
 * Zapisuje zgłoszenia z formularza /dolacz do arkusza Google.
 * Instrukcja wdrożenia: docs/zgloszenia/README.md
 *
 * Właściwości skryptu (Ustawienia projektu → Właściwości skryptu):
 *   SECRET                – ten sam ciąg co SIGNUP_WEBHOOK_SECRET na Vercelu
 *   SEND_CONFIRMATION     – "tak", jeśli zgłaszający ma dostać e-mail z potwierdzeniem
 *   FROM_EMAIL            – adres nadawcy; musi być dodany w Gmailu w „Wyślij pocztę jako”
 *   REPLY_TO              – adres, na który trafiają odpowiedzi na potwierdzenia
 *   NOTIFY_EMAILS         – adresy koordynatorów po przecinku (dzienne podsumowanie)
 *   DIGEST_ROW            – ostatni wiersz objęty podsumowaniem (ustawia dailyDigest)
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

const TASK_LABELS = {
  fundamenty: "fundamenty",
  murowanie: "murowanie",
  elektryka: "elektryka",
  inne: "gdzie trzeba",
};

const ACCOUNT = "22 1020 4027 0000 1902 1266 5271";
const TRANSFER_TITLE = "Na Kapliczkę Matki Bożej";
const SITE_URL = "https://kapliczkamorasko.pl";

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: "bad json" });
  }
  if (!data.secret || data.secret !== props.getProperty("SECRET")) {
    return json({ ok: false, error: "unauthorized" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet();
    sheet.appendRow(COLUMNS.map(([key]) => cell(key, data[key])));
  } finally {
    lock.releaseLock();
  }

  if (props.getProperty("SEND_CONFIRMATION") === "tak") {
    try {
      sendConfirmation(data);
    } catch (err) {
      console.error("confirmation e-mail failed", err);
    }
  }
  return json({ ok: true });
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(COLUMNS.map(([, header]) => header));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
  }
  return sheet;
}

function cell(key, value) {
  if (key === "submittedAt") return value ? new Date(value) : new Date();
  if (key === "buildTasks") return (value || []).map((t) => TASK_LABELS[t] || t).join(", ");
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

/** HTML version of the confirmation; tables and inline styles because mail clients ignore most CSS. */
function confirmationHtml(data, ways) {
  const font = "font-family:Inter,'Helvetica Neue',Helvetica,Arial,sans-serif;";
  const text = font + "margin:0 0 20px;font-size:17px;line-height:1.6;color:#1a2036;";
  const label = font + "margin:0 0 8px;font-size:13px;line-height:1.5;font-weight:600;color:#6f5422;";
  const list = ways
    .map((way) => `<tr><td valign="top" style="${font}padding:0 10px 6px 0;font-size:17px;line-height:1.5;color:#8a6a2e;">✓</td><td style="${font}padding:0 0 6px;font-size:17px;line-height:1.5;color:#1a2036;">${escapeHtml(way)}</td></tr>`)
    .join("");
  const payment = data.financial
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;background:#f4efe6;border-left:3px solid #b8955a;"><tr><td style="padding:18px 14px;">
        <p style="${label}">Konto parafii</p>
        <p style="${font}margin:0 0 16px;font-size:16px;letter-spacing:-0.3px;line-height:1.5;font-weight:600;color:#1b2d5c;">${ACCOUNT}</p>
        <p style="${label}">Tytuł przelewu</p>
        <p style="${font}margin:0;font-size:17px;line-height:1.5;color:#1a2036;">${TRANSFER_TITLE}</p>
      </td></tr></table>`
    : "";
  return `<!doctype html>
<html lang="pl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#ebe3d4;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ebe3d4;"><tr><td align="center" style="padding:24px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#faf7f1;">
    <tr><td style="background:#f4efe6;border-bottom:2px solid #b8955a;">
      <a href="${SITE_URL}"><img src="${SITE_URL}/opengraph-image.png" width="600" alt="Zbudujmy kapliczkę na Morasku" style="display:block;width:100%;height:auto;border:0;${font}font-size:22px;line-height:2;color:#1b2d5c;"></a>
    </td></tr>
    <tr><td style="padding:32px 28px 12px;">
      <h1 style="${font}margin:0 0 16px;font-size:26px;line-height:1.25;font-weight:600;color:#1b2d5c;">Szczęść Boże, ${escapeHtml(data.firstName)}!</h1>
      <p style="${text}">Dziękujemy za zgłoszenie. Zapisaliśmy:</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px;">${list}</table>
      <p style="${text}">Koordynatorzy odezwą się, gdy zaplanujemy pierwsze prace.</p>
      ${payment}
      <p style="${text}">Jeśli chcesz zmienić lub usunąć swoje dane, odpowiedz na tę wiadomość.</p>
    </td></tr>
    <tr><td style="background:#1b2d5c;padding:22px 28px;">
      <p style="${font}margin:0 0 6px;font-size:15px;line-height:1.5;color:#f4efe6;">Parafia pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku</p>
      <p style="${font}margin:0;font-size:15px;line-height:1.5;color:#dcc48f;"><a href="${SITE_URL}" style="color:#dcc48f;">kapliczkamorasko.pl</a> &nbsp;·&nbsp; <a href="${SITE_URL}/prywatnosc" style="color:#dcc48f;">Ochrona danych</a></p>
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
  send({
    to: to,
    subject: "Kapliczka: nowe zgłoszenia (" + rows.length + ")",
    body: "Nowe zgłoszenia od ostatniego podsumowania:\n\n" + lines.join("\n") + "\n\nArkusz: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
  props.setProperty("DIGEST_ROW", String(end));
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
