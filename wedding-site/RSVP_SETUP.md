# Where RSVPs go: Google Sheet + email (free, about 5 minutes)

Each RSVP becomes a new row in a Google Sheet, and you get an email for every reply.

## 1. Create the sheet and the script

1. Create a new Google Sheet, for example "Nayan & Gopi RSVPs".
2. In the sheet, open **Extensions → Apps Script**, delete what's there and paste:

```js
const NOTIFY_EMAIL = "your-email@example.com"; // who gets an email per RSVP ("" to turn off)

function doPost(e) {
  const p = e.parameter;
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Submitted", "Name", "Attending", "Vibe", "Plates", "Message"]);
  }
  sheet.appendRow([new Date(), p.name, p.attending, p.vibe, Number(p.plates) || 0, p.message]);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(
      NOTIFY_EMAIL,
      "New RSVP: " + p.name + " (" + p.attending + ")",
      "Name: " + p.name + "\nAttending: " + p.attending + "\nVibe: " + p.vibe +
        "\nPlates: " + p.plates + "\nMessage: " + (p.message || "-")
    );
  }
  return ContentService.createTextOutput("ok");
}
```

3. Click **Deploy → New deployment**, choose the type **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions, and copy the **Web app URL**. It ends in `/exec`.

## 2. Connect the website

- **On Vercel:** go to Project → Settings → Environment Variables and add
  `VITE_RSVP_ENDPOINT` = the Web app URL. Then **redeploy**, because the value is baked in at build time.
- **Locally:** create a file named `.env` in this folder with
  `VITE_RSVP_ENDPOINT=https://script.google.com/macros/s/…/exec`, then restart `npm run dev`.

Submit a test RSVP: a row appears in the sheet and an email arrives.

If you change the script later, use **Deploy → Manage deployments → Edit → New version**.
That way the URL stays the same.

Formspree or Web3Forms also work: put their form URL in `VITE_RSVP_ENDPOINT`. For Web3Forms,
also set `VITE_RSVP_ACCESS_KEY`.
