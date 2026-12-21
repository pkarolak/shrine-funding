/**
 * Zapisuje zgłoszenia z formularza /dolacz do arkusza Google.
 * Instrukcja wdrożenia: docs/zgloszenia/README.md
 *
 * Właściwości skryptu (Ustawienia projektu → Właściwości skryptu):
 *   SECRET                – ten sam ciąg co SIGNUP_WEBHOOK_SECRET na Vercelu
 *   SEND_CONFIRMATION     – "tak", jeśli zgłaszający ma dostać e-mail z potwierdzeniem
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
  MailApp.sendEmail({
    to: data.email,
    name: "Kapliczka Matki Bożej Gietrzwałdzkiej – Parafia Morasko",
    subject: "Dziękujemy za zgłoszenie – kapliczka na Morasku",
    body:
      "Szczęść Boże, " + data.firstName + "!\n\n" +
      "Dziękujemy za zgłoszenie. Zapisaliśmy: " + ways.join(", ") + ".\n" +
      "Koordynatorzy odezwą się, gdy zaplanujemy pierwsze prace.\n\n" +
      "Jeśli chcesz zmienić lub usunąć swoje dane, odpowiedz na tę wiadomość.\n\n" +
      "Parafia pw. Ścięcia św. Jana Chrzciciela w Poznaniu-Morasku",
  });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
