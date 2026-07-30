import { google } from "googleapis";

/**
 * Shared Google service-account auth for the Calendar + Sheets integrations.
 * Requires GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
 * (see SETUP.md). The calendar and the leads sheet must each be individually
 * shared with the service account's email — a service account has no access
 * of its own to anything it hasn't been invited to.
 */
export function getGoogleAuth(scopes: string[]) {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  if (!email || !rawKey) {
    throw new Error("missing_google_service_account_credentials");
  }
  // Vercel env vars can't hold literal newlines; the key is stored with \n escapes.
  const privateKey = rawKey.includes("\\n") ? rawKey.replace(/\\n/g, "\n") : rawKey;
  return new google.auth.JWT({ email, key: privateKey, scopes });
}
