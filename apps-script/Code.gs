const SPREADSHEET_ID = "1xDHHLoob62cDh386_wmW2Y2I7HBHPhwbZI7mmxXHypQ";
const RESPONSE_SHEET = "Confirmaciones";

function doPost(event) {
  const payload = JSON.parse((event.parameter && event.parameter.payload) || "{}");
  const name = String(payload.name || "").trim().replace(/[\u0000-\u001f]/g, " ").slice(0, 80);
  const attendees = Number(payload.attendees);

  if (payload.website) {
    return resultPage(true);
  }
  if (!name || !Number.isInteger(attendees) || attendees < 1 || attendees > 15) {
    return resultPage(false);
  }

  const safeName = /^[=+\-@]/.test(name) ? "'" + name : name;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(RESPONSE_SHEET) || spreadsheet.insertSheet(RESPONSE_SHEET);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Fecha de confirmación", "Nombre", "Personas"]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), safeName, attendees]);
  } finally {
    lock.releaseLock();
  }
  return resultPage(true);
}

function resultPage(ok) {
  const status = ok ? "true" : "false";
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body><script>' +
    'window.parent.postMessage({type:"rsvp-result",ok:' + status + '},"*");' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
