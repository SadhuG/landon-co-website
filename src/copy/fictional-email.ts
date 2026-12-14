/**
 * The pop-up shown instead of opening a mail app, dialler or WhatsApp when
 * any contact link is clicked (Figma section "Fictional contact pop-up" on
 * the Design page: email and phone versions). The studio is fictional and
 * its domain belongs to someone else, so nothing is sent or dialled.
 * `{value}` is the clicked address or number, set in Ink in the Stone text.
 */
const before =
  "Landon & Co. is a fictional studio, made as a portfolio project.";

export const fictionalContact = {
  label: "Fictional project",
  close: "Got it",
  email: {
    title: "This email address isn’t real.",
    before,
    after:
      "is an imagined address that only represents the studio. It isn’t meant for real messages, and any real mailbox with the same address is a coincidence.",
  },
  phone: {
    title: "This phone number isn’t real.",
    before,
    after:
      "is an imagined number that only represents the studio. It isn’t meant for real calls or messages, and any real line with the same number is a coincidence.",
  },
} as const;

export type FictionalContactKind = "email" | "phone";
