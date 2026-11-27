/**
 * Turns a name into a web address segment: "Kiln & Co. Café" → "kiln-co-cafe".
 * Accents are stripped, apostrophes dropped ("D’Souza" → "dsouza"), and every
 * other run of non-letters becomes a single hyphen.
 */
export function toSlug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’‘`]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
