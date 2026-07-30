import { google } from "googleapis";
import { getGoogleAuth } from "@/lib/googleAuth";
import type { BookingLead } from "@/lib/calendar";

/**
 * Appends one row per lead to the Google Sheet acting as Carlos's lead
 * database — opens and exports like a normal spreadsheet (Excel-compatible),
 * unlike a literal .xlsx file which can't persist on serverless hosting.
 * Requires GOOGLE_SHEET_ID (share the sheet with the service account email
 * as Editor) — see SETUP.md.
 */
export async function appendLeadRow(lead: BookingLead, eventLink?: string) {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) throw new Error("missing_google_sheet_id");
  const tab = process.env.GOOGLE_SHEET_TAB || "Leads";

  const auth = getGoogleAuth(["https://www.googleapis.com/auth/spreadsheets"]);
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${tab}!A:F`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [[new Date().toISOString(), lead.nombre, lead.contacto, lead.motivo || "", lead.slot, eventLink || ""]],
    },
  });
}
