// Tracker backup: paste into Extensions > Apps Script of your Google Sheet.
var PASS = 'change-this-passcode';   // must match the passcode in the app
var FILE = 'tracker_store.json';     // backup file created in your Drive

function store_() {
  var f = DriveApp.getFilesByName(FILE);
  return f.hasNext() ? f.next() : DriveApp.createFile(FILE, '{}');
}
function t_(x) { x = String(x == null ? '' : x); return /^[=+\-@]/.test(x) ? "'" + x : x; }

function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var body = JSON.parse(e.postData.contents);
    if (body.p !== PASS) return out_({ error: 'bad passcode' });
    var f = store_(), s = JSON.parse(f.getBlob().getDataAsString() || '{}'), ch = false, en = body.e || {};
    for (var k in en) { var o = s[k]; if (!o || en[k].t > o.t) { s[k] = en[k]; ch = true; } }
    if (ch) { f.setContent(JSON.stringify(s)); sheet_(s); }
    return out_({ s: s });
  } finally { lock.releaseLock(); }
}
function doGet() { return ContentService.createTextOutput('Tracker backup is running'); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function sheet_(s) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var head = ['Date','Weight','Kcal','Wake','Water L','Fajr','Dhuhr','Asr','Maghrib','Isha','Quran','Workout','Breakfast protein','Lunch protein','Dinner protein','Read','Job search','Steps','Sleep','Calories ok','No sugar','No phone','No Mastar','Wake on time','Mood','Energy','Note'];
  var ids = ['quran','w1','bf','lu','di','rd','jb','st','sl','cal','nosugar','phone','nomastar','wakeup'];
  var pr = ['fajr','dhuhr','asr','maghrib','isha'];
  var rows = [head];
  Object.keys(s).filter(function (k) { return /^\d{4}-\d\d-\d\d$/.test(k) && s[k].v; }).sort().forEach(function (k) {
    var d = s[k].v, r = ["'" + k, d.wt || '', d.kcal || '', d.wakeuptime || '', d.waterL || ''];
    pr.forEach(function (p) { r.push(d['p_' + p] ? 1 : ''); });
    ids.forEach(function (i) { r.push(d[i] === true ? 'Yes' : d[i] === false ? 'No' : ''); });
    r.push(d.mood || '', d.energy || '', t_(d.note)); rows.push(r);
  });
  var sh = ss.getSheetByName('Days') || ss.insertSheet('Days');
  sh.clearContents(); sh.getRange(1, 1, rows.length, head.length).setValues(rows); sh.setFrozenRows(1);
  var todos = (s.__todos && s.__todos.v) || [], tr = [['Task','Category','Priority','Done','Added']];
  todos.forEach(function (x) { tr.push([t_(x.text), x.cat, x.pri, x.done ? 'Yes' : '', x.date]); });
  var tk = ss.getSheetByName('Tasks') || ss.insertSheet('Tasks');
  tk.clearContents(); tk.getRange(1, 1, tr.length, 5).setValues(tr);
}
