/**
 * The pop-up shown instead of opening a mail app when any email link is
 * clicked (Figma "Contact · Email pop-up · Desktop / Mobile · Design",
 * section "Fictional email pop-up" on the Design page). The studio is
 * fictional and its domain belongs to someone else, so no mail is sent.
 */
export const fictionalEmail = {
  label: "Fictional project",
  title: "This email address isn’t real.",
  /** The clicked address is set in Ink inside the Stone sentence. */
  before: "Landon & Co. is a fictional studio, made as a portfolio project.",
  after:
    "is an imagined address that only represents the studio. It isn’t meant for real messages, and any real mailbox with the same address is a coincidence.",
  close: "Got it",
};
