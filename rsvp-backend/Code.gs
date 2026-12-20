/**
 * RSVP receiver for the wedding site.
 *
 * Paste this into the Google Sheet's Apps Script editor
 * (Extensions > Apps Script), then deploy it as a web app.
 * Each RSVP from the site becomes one row on the "RSVPs" tab.
 * Setup steps: rsvp-backend/README.md
 */

const SHEET_NAME = 'RSVPs'
const TIME_ZONE = 'Asia/Kolkata'

// Sheet column -> field the site sends. Order here is the column order.
const COLUMNS = [
  ['Submitted at (IST)', 'submittedAt'],
  ['Full name', 'name'],
  ['Phone', 'phone'],
  ['Arrival date', 'arrivalDate'],
  ['Arrival time', 'arrivalTime'],
  ['Arriving by', 'arrivalBy'],
  ['Departure date', 'departureDate'],
  ['Departure time', 'departureTime'],
  ['Leaving by', 'departureBy'],
  ['Coming with', 'comingWith'],
  ['Guests', 'guests'],
  ['Side', 'side'],
  ['Note for the family', 'message'],
]

const MAX_LENGTH = 1000

function doPost(e) {
  const params = (e && e.parameter) || {}
  // A quick check that this came from the form, not a random hit.
  if (!params.name || !params.phone) return reply('missing name or phone')

  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const sheet = getSheet()
    sheet.appendRow(COLUMNS.map(([, field]) => cellValue(field, params[field])))
  } finally {
    lock.releaseLock()
  }
  return reply('ok')
}

// Opening the web app URL in a browser shows this, which is handy for checking the deployment.
function doGet() {
  return reply('RSVP endpoint is live')
}

function cellValue(field, raw) {
  if (field === 'submittedAt') {
    return Utilities.formatDate(new Date(), TIME_ZONE, 'dd MMM yyyy, h:mm a')
  }
  if (field === 'guests') {
    const count = parseInt(raw, 10)
    return Number.isFinite(count) ? count : ''
  }
  const text = String(raw || '').trim().slice(0, MAX_LENGTH)
  // The leading apostrophe keeps text as text: phone numbers keep their +91
  // and leading zeros, and nothing a guest types can run as a formula.
  return text ? "'" + text : ''
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet()
  const sheet = book.getSheetByName(SHEET_NAME) || book.getSheets()[0].setName(SHEET_NAME)
  // Write the header on first use, and rewrite it when COLUMNS changes.
  const titles = COLUMNS.map(([title]) => title)
  const header = sheet.getRange(1, 1, 1, titles.length)
  if (header.getValues()[0].join('|') !== titles.join('|')) {
    header.setValues([titles])
    header.setFontWeight('bold').setBackground('#dcebdd')
    sheet.setFrozenRows(1)
    sheet.setColumnWidth(titles.length, 320)
  }
  return sheet
}

function reply(text) {
  return ContentService.createTextOutput(text)
}
