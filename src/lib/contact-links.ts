/** Turns displayed contact details into tappable link targets. */

const digits = (value: string) => value.replace(/\D/g, "");

export const telHref = (phone: string) => `tel:+${digits(phone)}`;
export const whatsappHref = (number: string) =>
  `https://wa.me/${digits(number)}`;
export const mailHref = (email: string) => `mailto:${email}`;
