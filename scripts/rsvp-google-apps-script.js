// Paste into Google Sheet → Extensions → Apps Script
// Deploy as Web app (Execute as: Me, Who has access: Anyone)
// After any change: Deploy → Manage deployments → Edit → New version → Deploy
// Open the /exec URL once in browser while logged in as owner to authorize.

function doGet(e) {
  return handleRsvp(e.parameter);
}

function doPost(e) {
  const params = e.parameter || {};

  if (e.postData && e.postData.type === "application/json") {
    try {
      const json = JSON.parse(e.postData.contents);
      return handleRsvp({
        fullName: json.fullName,
        guestCount: json.guestCount,
        phone: json.phone,
      });
    } catch (err) {
      return jsonResponse({ ok: false, error: String(err) });
    }
  }

  return handleRsvp(params);
}

function getRsvpSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const namedSheet = spreadsheet.getSheetByName("RSVP");

  if (namedSheet) {
    return namedSheet;
  }

  const sheets = spreadsheet.getSheets();
  return sheets.length > 0 ? sheets[0] : null;
}

function handleRsvp(params) {
  try {
    const sheet = getRsvpSheet();

    if (!sheet) {
      return jsonResponse({ ok: false, error: "No sheets found" });
    }

    const fullName = String(params.fullName || "").trim();
    const guestCount = Number(params.guestCount);
    const phone = String(params.phone || "").trim();

    if (!fullName || fullName.length < 3 || !guestCount || guestCount < 1 || !phone) {
      return jsonResponse({ ok: false, error: "Invalid data" });
    }

    sheet.appendRow([new Date(), fullName, guestCount, phone]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
