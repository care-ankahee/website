type GoogleSheetFormType = 'booking' | 'community_wall';

export async function sendFormToGoogleSheet(formType: GoogleSheetFormType, submission: object) {
  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!endpoint) return false;
  const webhookToken = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  if (!webhookToken) throw new Error('GOOGLE_APPS_SCRIPT_TOKEN is not configured.');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...submission,
      formType,
      webhookToken,
    }),
    cache: 'no-store',
    redirect: 'follow',
  });

  const responseText = await response.text();
  let result: { success?: boolean; error?: string };

  try {
    result = JSON.parse(responseText) as { success?: boolean; error?: string };
  } catch {
    throw new Error('Google Apps Script returned an invalid response.');
  }

  if (!response.ok || result.success !== true) {
    throw new Error(result.error || `Google Apps Script request failed (${response.status}).`);
  }

  return true;
}
