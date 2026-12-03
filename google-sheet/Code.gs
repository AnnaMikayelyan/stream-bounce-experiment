/**
 * Stream-bounce experiment: receives results and stores them in this Google Sheet.
 *
 * Paste this whole file into Extensions > Apps Script of the results sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * What it does
 *  - GET  ?action=condition : gives the next part order (0 = A first, 1 = B first),
 *                             alternating for each new participant, so the orders stay balanced.
 *  - POST {participant_code, is_test, columns, rows} : adds the participant's trial rows
 *                             to the "data" tab (test runs go to the "test" tab instead).
 * Each participant is stored only once, even if the browser sends the results twice.
 */

var DATA_TAB = 'data';
var TEST_TAB = 'test';
var CODE_FORMAT = /^\d{6}-[A-Z2-9]{4}$/;   // anonymous code, e.g. 261203-K7QM
var MAX_ROWS = 100;                         // one session has 32 rows
var MAX_COLUMNS = 80;
var MAX_TEXT = 2000;                        // longest text kept in one cell

function doGet(e) {
  var action = e && e.parameter ? e.parameter.action : '';
  if (action !== 'condition') return reply({ ok: true, message: 'Stream-bounce results receiver is running.' });
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var props = PropertiesService.getScriptProperties();
    var n = Number(props.getProperty('next_condition') || 0);
    props.setProperty('next_condition', String(n + 1));
    return reply({ ok: true, condition: n % 2 });
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'not JSON' });
  }
  var problem = check(body);
  if (problem) return reply({ ok: false, error: problem });

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var sheet = tab(body.is_test ? TEST_TAB : DATA_TAB);
    var header = headerOf(sheet, body.columns);
    var codeCol = header.indexOf('participant_code');

    // Already stored (the browser retried after a slow answer): do not add it again
    if (sheet.getLastRow() > 1) {
      var codes = sheet.getRange(2, codeCol + 1, sheet.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < codes.length; i++) {
        if (String(codes[i][0]) === body.participant_code) return reply({ ok: true, duplicate: true });
      }
    }

    var values = body.rows.map(function (row) {
      var byName = {};
      body.columns.forEach(function (c, j) { byName[c] = row[j]; });
      return header.map(function (c) { return clean(byName[c]); });
    });
    sheet.getRange(sheet.getLastRow() + 1, 1, values.length, header.length).setValues(values);
    return reply({ ok: true, stored: values.length });
  } finally {
    lock.releaseLock();
  }
}

// Rejects anything that does not look like results from the experiment
function check(b) {
  if (!b || typeof b !== 'object') return 'empty';
  if (!CODE_FORMAT.test(String(b.participant_code || ''))) return 'bad participant code';
  if (!Array.isArray(b.columns) || !b.columns.length || b.columns.length > MAX_COLUMNS) return 'bad columns';
  if (b.columns.indexOf('participant_code') < 0) return 'no participant_code column';
  for (var i = 0; i < b.columns.length; i++) {
    if (!/^[A-Za-z0-9_]{1,40}$/.test(String(b.columns[i]))) return 'bad column name';
  }
  if (!Array.isArray(b.rows) || !b.rows.length || b.rows.length > MAX_ROWS) return 'bad rows';
  for (i = 0; i < b.rows.length; i++) {
    if (!Array.isArray(b.rows[i]) || b.rows[i].length !== b.columns.length) return 'bad row';
  }
  return '';
}

function tab(name) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name) || book.insertSheet(name);
  return sheet;
}

// Writes the column names in row 1 the first time, and adds any new column at the end
function headerOf(sheet, columns) {
  var header = [];
  if (sheet.getLastRow() > 0 && sheet.getLastColumn() > 0) {
    header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  }
  var added = false;
  columns.forEach(function (c) { if (header.indexOf(c) < 0) { header.push(c); added = true; } });
  if (added) {
    sheet.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return header;
}

// Keeps numbers as numbers. Text is shortened and stored exactly as sent: the leading ' tells
// Google Sheets not to turn it into a number, date or formula (so a sound pattern "0110" stays "0110").
function clean(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  return "'" + String(v).slice(0, MAX_TEXT);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
