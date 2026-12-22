/**
 * Zapisuje zgłoszenia z formularza /dolacz do arkusza Google.
 * Instrukcja wdrożenia: docs/zgloszenia/README.md
 *
 * Właściwości skryptu (Ustawienia projektu → Właściwości skryptu):
 *   SECRET                – ten sam ciąg co SIGNUP_WEBHOOK_SECRET na Vercelu
 *   SEND_CONFIRMATION     – "tak", jeśli zgłaszający ma dostać e-mail z potwierdzeniem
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
  };
  const replyTo = props.getProperty("REPLY_TO");
  if (replyTo) message.replyTo = replyTo;
  MailApp.sendEmail(message);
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
  MailApp.sendEmail({
    to: to,
    subject: "Kapliczka: nowe zgłoszenia (" + rows.length + ")",
    body: "Nowe zgłoszenia od ostatniego podsumowania:\n\n" + lines.join("\n") + "\n\nArkusz: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
  props.setProperty("DIGEST_ROW", String(end));
}

/** Manual check from the Apps Script editor: requires SECRET, REPLY_TO and SEND_CONFIRMATION=tak; appends a test row, sends the confirmation to REPLY_TO, and throws if the post is not ok. */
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
