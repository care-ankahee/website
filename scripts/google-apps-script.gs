const FORM_COLUMNS = {
  booking: [
    'id', 'timestamp', 'name', 'email', 'phone', 'contactMethod',
    'enquiryType', 'message', 'therapist', 'consent'
  ],
  community_wall: [
    'id', 'timestamp', 'message', 'isAnonymous', 'name', 'email', 'status'
  ]
};

function doPost(event) {
  try {
    const submission = JSON.parse(event.postData.contents || '{}');
    const properties = PropertiesService.getScriptProperties();
    const expectedToken = properties.getProperty('ANKAHEE_WEBHOOK_TOKEN');
    const spreadsheetId = properties.getProperty('ANKAHEE_SPREADSHEET_ID');

    if (!expectedToken || submission.webhookToken !== expectedToken) {
      return jsonResponse({ success: false, error: 'Unauthorized' });
    }

    const columns = FORM_COLUMNS[submission.formType];
    if (!columns) {
      return jsonResponse({ success: false, error: 'Unknown form type' });
    }
    if (!spreadsheetId) {
      return jsonResponse({ success: false, error: 'Spreadsheet ID is not configured' });
    }

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheetName = submission.formType === 'booking' ? 'Bookings' : 'Community Wall';
    const sheet = spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(columns);
    }

    const row = columns.map((column) => safeCell(submission[column]));
    sheet.appendRow(row);

    return jsonResponse({ success: true });
  } catch (error) {
    return jsonResponse({ success: false, error: String(error) });
  }
}

function safeCell(value) {
  if (value === null || value === undefined) return '';
  if (typeof value !== 'string') return value;
  return /^[=+@\-]/.test(value) ? `'${value}` : value;
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
AKfycbwAIcT12Hm_Gbegv1UrRkNX72Y7vG1LWLGNRMjlK_xxzAo7Su-cJVvJ7PKO23NC7eHRDg

https://script.google.com/macros/s/AKfycbwAIcT12Hm_Gbegv1UrRkNX72Y7vG1LWLGNRMjlK_xxzAo7Su-cJVvJ7PKO23NC7eHRDg/exec

Client_Leads