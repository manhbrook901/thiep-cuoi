/** @OnlyCurrentDoc */  // chỉ xin quyền với đúng file Sheet này, không đụng các file khác
// Dán đoạn này vào Google Sheet: Tiện ích mở rộng → Apps Script
// Sau đó: Triển khai → Tùy chọn triển khai mới → Ứng dụng web
//   - Thực thi với tư cách: Tôi
//   - Người có quyền truy cập: Bất kỳ ai
// Copy URL ứng dụng web, dán vào CONFIG.rsvpEndpoint trong index.html
//
// Sheet có 3 cột: Thời gian | Lời chúc | Hiện
// - Cột "Hiện" là ô tích. Bỏ tích ô nào thì khách mở thiệp sau đó không thấy lời chúc ấy nữa.
// - Lời chúc có từ ngữ xấu, đường link hoặc số điện thoại sẽ tự bị bỏ tích.

// true  = mọi lời chúc mới đều ẩn, hai bạn tự tích ô "Hiện" cho lời nào muốn hiện
// false = lời chúc sạch tự hiện ngay, chỉ ẩn lời bị bộ lọc bắt
const DUYET_TAY = false;

const BAD_PLAIN = ['dm', 'dmm', 'dcm', 'dkm', 'dmcs', 'vcl', 'vkl', 'vcc', 'vl', 'clm', 'cmm', 'cc', 'djt', 'fuck', 'fuk', 'shit', 'bitch',
  'du ma', 'dit me', 'dit con', 'lon me', 'con cho', 'oc cho', 'suc vat', 'khon nan', 'mat day', 'me may', 'bo may', 'cam sung',
  'ly di', 'ly hon', 'bo nhau', 'chia tay', 'thang ngu', 'con ngu', 'do ngu', 'ngu nhu', 'vo hoc', 'rac ruoi', 'cut di', 'do khon'];
const BAD_ACCENT = ['lồn', 'địt', 'đéo', 'đĩ', 'điếm', 'buồi', 'cặc', 'chó', 'cút', 'đần', 'ngáo', 'khốn'];

function isBad(t) {
  const low = String(t).toLowerCase().normalize('NFC');
  const plain = ' ' + low.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').replace(/([a-z])\1{2,}/g, '$1$1') + ' ';
  const acc = ' ' + low.replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ';
  if (/https?:|www\.|\.(com|vn|net|me|xyz)\b|\d{8,}/.test(low.replace(/\s/g, ''))) return true;
  return BAD_PLAIN.some(w => plain.includes(' ' + w + ' ')) || BAD_ACCENT.some(w => acc.includes(' ' + w + ' '));
}

function getSheet_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Thời gian', 'Lời chúc', 'Hiện']);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 150).setColumnWidth(2, 520).setColumnWidth(3, 70);
    sheet.getRange('A1:C1').setFontWeight('bold').setBackground('#2E3A2B').setFontColor('#F6F1E7');
    sheet.getRange('A2:A').setNumberFormat('dd/mm/yyyy hh:mm');
    sheet.getRange('B2:B').setWrap(true);
    SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone('Asia/Ho_Chi_Minh');
  }
  return sheet;
}

// Nhận lời chúc khách gửi
function doPost(e) {
  const msg = String((e.parameter && e.parameter.message) || '').trim().slice(0, 200);
  if (!msg) return ContentService.createTextOutput('ok');
  const lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    const sheet = getSheet_();
    const show = !DUYET_TAY && !isBad(msg);
    // dấu ' ở đầu để Sheet luôn coi là chữ, không chạy công thức nếu ai đó gửi "=..."
    sheet.appendRow([new Date(), "'" + msg, show]);
    sheet.getRange(sheet.getLastRow(), 3).insertCheckboxes().setValue(show);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}

// Trả danh sách lời chúc được phép hiện cho phần pháo hoa trên thiệp
function doGet() {
  const sheet = getSheet_();
  const n = sheet.getLastRow() - 1;
  const rows = n > 0 ? sheet.getRange(2, 2, n, 2).getValues() : [];
  const out = rows
    .filter(r => r[1] === true && String(r[0]).trim() && !isBad(r[0]))
    .map(r => ({ message: String(r[0]).trim() }));
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
