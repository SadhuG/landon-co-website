/**
 * Contact form fields and their checks, shared by the browser and the server
 * action so both reject the same things.
 */

export const ENQUIRY_FIELDS = [
  "name",
  "email",
  "phone",
  "service",
  "message",
] as const;

export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/**
 * Error copy, shown in Laterite under the field (Figma Input field,
 * State=Error). The email line is verbatim from Figma "Form error" 186:12458;
 * Figma shows no other errors, so the rest follow its wording.
 */
export const ENQUIRY_ERRORS = {
  name: "Add your name so we know who to reply to.",
  email: "Add your email so we can reply.",
  phone: "Check the number, or leave it empty.",
  message: "Add a few lines about your site.",
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{7,}$/;

export function validateEnquiry(input: Enquiry): {
  ok: boolean;
  errors: EnquiryErrors;
} {
  const v = (k: EnquiryField) => (input[k] ?? "").trim();
  const errors: EnquiryErrors = {};
  if (!v("name")) errors.name = ENQUIRY_ERRORS.name;
  if (!EMAIL.test(v("email"))) errors.email = ENQUIRY_ERRORS.email;
  if (v("phone") && !PHONE.test(v("phone")))
    errors.phone = ENQUIRY_ERRORS.phone;
  if (!v("message")) errors.message = ENQUIRY_ERRORS.message;
  return { ok: Object.keys(errors).length === 0, errors };
}

export type EnquiryResult = { ok: boolean; errors: EnquiryErrors };

/** The five fields from a submitted form; anything else is ignored. */
export function readEnquiry(data: FormData): Enquiry {
  return Object.fromEntries(
    ENQUIRY_FIELDS.map((k) => {
      const value = data.get(k);
      return [k, typeof value === "string" ? value : ""];
    }),
  ) as Enquiry;
}
