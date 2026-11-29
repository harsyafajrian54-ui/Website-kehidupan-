/**
 * Kompas Hidup — Penerima data pendaftaran ke Google Sheet
 *
 * Cara pakai singkat (detail di README.md):
 * 1. Buat Google Sheet baru.
 * 2. Menu Extensions ▸ Apps Script, lalu tempel seluruh isi file ini.
 * 3. (Opsional) Project Settings ▸ Script properties ▸ tambah 'SECRET'.
 * 4. Deploy ▸ New deployment ▸ Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Salin URL yang berakhiran /exec, tempel ke assets/config.js (sheetWebhookUrl).
 */

var SHEET_NAME = 'Pendaftaran';
var HEADERS = ['Waktu', 'Jenis', 'Nama', 'Email', 'Sumber'];

function doPost(e) {
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    // Verifikasi rahasia opsional (kosong = tanpa verifikasi).
    var expected = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (expected && data.secret !== expected) {
      return json({ ok: false, error: 'unauthorized' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      data.type || 'register',
      data.name || '',
      data.email || '',
      data.src || '',
    ]);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json({ ok: true, service: 'Kompas Hidup Sheet Logger' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
