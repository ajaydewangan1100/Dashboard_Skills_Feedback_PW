// Create at script.google.com (view access to the sheet is enough)
var TAB_NAME = 'Form responses'; // change if your tab has a different name

function doGet(e) {
  var token = PropertiesService.getScriptProperties().getProperty('API_TOKEN');
  if (!token || !e || !e.parameter || e.parameter.token !== token) return json({ error: 'Unauthorized' });

  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(TAB_NAME);
  if (!sheet) return json({ error: 'Tab not found: ' + TAB_NAME });

  var values = sheet.getDataRange().getValues();
  var head = values[0].map(function (h) { return String(h).toLowerCase().trim(); });
  function find(keys) {
    for (var a = 0; a < keys.length; a++)
      for (var i = 0; i < head.length; i++)
        if (head[i] === keys[a] || (keys[a].length > 5 && head[i].indexOf(keys[a]) >= 0)) return i;
    return -1;
  }
  // Only these columns leave the sheet. Phone and email columns are never sent.
  var cols = [
    ['date', find(['submission date', 'date', 'timestamp'])],
    ['name', find(['name'])],
    ['course', find(['course'])],
    ['center', find(['center', 'centre'])],
    ['mentor', find(['with the mentor', 'mentor'])],
    ['course content', find(['course content'])],
    ['assistant faculty', find(['assistant faculty'])],
    ['feedback or suggestions', find(['feedback or suggestions', 'expectations'])]
  ];
  var tz = ss.getSpreadsheetTimeZone();
  if (typeof tz !== 'string' || !tz) tz = 'Asia/Kolkata'; // some view-only sheets report no time zone
  var rows = values.slice(1).map(function (r) {
    return cols.map(function (c) {
      var v = c[1] < 0 ? '' : r[c[1]];
      if (v instanceof Date) return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
      if (c[0] === 'feedback or suggestions' || c[0] === 'name') return hide(String(v));
      return v;
    });
  });
  var header = cols.filter(function () { return true; }).map(function (c) { return c[1] < 0 && c[0] !== 'name' && c[0] !== 'feedback or suggestions' ? 'missing' : c[0]; });
  return json({ rows: [header].concat(rows), updated: new Date().toISOString() });
}

// Masks emails and phone numbers typed inside text
function hide(s) {
  return s.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[email hidden]')
          .replace(/(\+?\d[\s-]?){10,13}/g, '[number hidden] ');
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
