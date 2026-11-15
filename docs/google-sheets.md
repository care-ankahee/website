# Google Sheets form connection

The booking and Community Wall forms send their submissions through the server to the Google Apps Script web app. The script creates and appends rows to two tabs: `Bookings` and `Community Wall`.

## Deploy the Apps Script

1. Create or open the Google Sheet that should receive submissions.
2. Open **Extensions → Apps Script** and paste in `scripts/google-apps-script.gs`.
3. In **Project Settings → Script Properties**, add:
   - `ANKAHEE_SPREADSHEET_ID`: the ID from the Google Sheet URL.
   - `ANKAHEE_WEBHOOK_TOKEN`: a long random secret.
4. Deploy the script as a **Web app**, executing as your account. Set access so the app can receive requests from the website.
5. Copy the deployed `/exec` URL.
6. Add these server-side environment variables to the local app and production host:

   ```env
   GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
   GOOGLE_APPS_SCRIPT_TOKEN=the-same-random-secret
   ```

The URL and token must stay server-side; do not prefix them with `NEXT_PUBLIC_`. Redeploy the web app after changing its code or access settings. The script will create either sheet tab the first time a matching form is submitted.

When `GOOGLE_APPS_SCRIPT_URL` is absent, booking submissions keep using the existing local lead store and Community Wall submissions keep using the existing local/Sanity flow. Once the URL is configured, the token is also required; endpoint or token errors fail the submission instead of silently reporting a successful sheet write.
