"use server";

import {
  readEnquiry,
  validateEnquiry,
  type EnquiryResult,
} from "@/lib/enquiry";

/**
 * Server side of the enquiry form (homepage and /contact). Runs the same
 * checks as the browser, so a note that skips them is still rejected.
 * Returns only the errors, never what was typed, and logs nothing.
 */
export async function sendEnquiry(data: FormData): Promise<EnquiryResult> {
  const enquiry = readEnquiry(data);
  const result = validateEnquiry(enquiry);
  if (!result.ok) return result;

  // TODO(delivery): send to mail service or CRM

  return { ok: true, errors: {} };
}
