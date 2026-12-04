/**
 * Where RSVPs go.
 *
 * Set VITE_RSVP_ENDPOINT (in Vercel → Project → Settings → Environment Variables,
 * or a local .env file) to a Google Apps Script web-app URL (see RSVP_SETUP.md):
 * every reply is then added as a row in your Google Sheet and you get an email.
 * It also works with Formspree / Web3Forms URLs (VITE_RSVP_ACCESS_KEY for Web3Forms).
 *
 * Without an endpoint the form still works for guests, but replies are not saved anywhere.
 */
export type RsvpData = {
  name: string;
  attending: string;
  vibe: string;
  plates: number;
  message: string;
};

const ENDPOINT = import.meta.env.VITE_RSVP_ENDPOINT as string | undefined;
const ACCESS_KEY = import.meta.env.VITE_RSVP_ACCESS_KEY as string | undefined;

export const rsvpConfigured = Boolean(ENDPOINT);

export async function sendRsvp(data: RsvpData): Promise<void> {
  if (!ENDPOINT) {
    console.warn("RSVP not saved: set VITE_RSVP_ENDPOINT (see RSVP_SETUP.md).", data);
    return;
  }
  const body = new URLSearchParams({
    name: data.name,
    attending: data.attending,
    vibe: data.vibe,
    plates: String(data.plates),
    message: data.message,
    submitted: new Date().toISOString(),
    subject: `RSVP from ${data.name}`,
  });
  if (ACCESS_KEY) body.set("access_key", ACCESS_KEY);
  // A simple form-encoded POST: Apps Script, Formspree and Web3Forms all accept it,
  // and "no-cors" avoids cross-origin issues (a network failure still throws).
  await fetch(ENDPOINT, { method: "POST", body, mode: "no-cors" });
}
