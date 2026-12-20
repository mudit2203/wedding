# RSVP backend (Google Sheet)

The RSVP form posts each answer to a small Google Apps Script web app, which
adds a row to the [wedding rsvp](https://docs.google.com/spreadsheets/d/1K3ZJfOII3S14oFxB3IoyG92gwg0MCeVZb__oTzex1nA/edit) sheet.
Nothing else to host or pay for.

## One-time setup (about 5 minutes)

1. Open the sheet with the Google account that owns it.
2. **Extensions > Apps Script.** Delete what is in `Code.gs`, paste in
   [`Code.gs`](Code.gs) from this folder, and save.
3. **Deploy > New deployment.** Click the gear next to "Select type" and pick
   **Web app**. Set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, then **Authorize access** and allow it with your account.
   Google may say the app isn't verified: click **Advanced > Go to (project name)**.
   It is your own script, so this is safe.
5. Copy the **Web app URL** (it ends in `/exec`). Opening it in a browser should
   show "RSVP endpoint is live".
6. In Vercel: **Project > Settings > Environment Variables**, add
   `VITE_RSVP_ENDPOINT` = that URL, for Production and Preview.
7. Redeploy (Deployments > latest > Redeploy). Vite reads the variable at build
   time, so the site only picks it up after a new build.

Send one test RSVP from the live site. A row appears on the **RSVPs** tab; the
header row is created on the first RSVP.

## Changing the script later

After editing `Code.gs`, use **Deploy > Manage deployments > Edit (pencil) >
Version: New version > Deploy**. This keeps the same URL, so Vercel needs no change.
"New deployment" would make a new URL.

## Notes

- Without `VITE_RSVP_ENDPOINT` (for example in local dev), the form only pretends
  to send.
- The form sends with `no-cors`, because Apps Script doesn't answer CORS
  preflights. The site therefore can't see whether the row was written, so do the
  test RSVP above after any change.
