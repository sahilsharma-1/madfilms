// One place for every contact detail on the site. Fill in the empty ones and the buttons appear by themselves.
export const EMAIL = "itsahil613@gmail.com"; // every email button and link, and the enquiry form, use this address
export const BOOKING_URL = "https://calendly.com/itsahil613/15-minute-call-with-mad-company"; // 15-minute call on Calendly. Empty: the booking buttons hide and "Schedule a call" opens an email instead.
export const BOOKING_LABEL = "Book a 15-minute call";
export const WHATSAPP = "919717368303"; // sales team, digits only with country code. Empty: no WhatsApp link is shown.
export const PHONE = "+919717368303";    // sales team, for call links. Empty: no call link is shown.
export const PHONE_DISPLAY = "+91 97173 68303";
export const YOUTUBE = "https://www.youtube.com/@whitehorseproduction-c3b"; // MAD Company's YouTube channel (the handle still says whitehorseproduction)
// MAD Company's social pages, full URLs. Empty ones are not shown. They appear in the menu, the footer,
// the homepage hero and the sameAs list of the structured data.
export const SOCIAL = {
  instagram: "https://www.instagram.com/madcompany.in/",
  linkedin: "https://www.linkedin.com/company/madcompany-in/",
  facebook: "https://www.facebook.com/madcompany.in",
  youtube: YOUTUBE,
};
export const SOCIAL_URLS = Object.values(SOCIAL).filter(Boolean);

export const mailto = (subject, body) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
export const callHref = BOOKING_URL || mailto("Schedule a call");
// Opens WhatsApp to the sales team with `text` typed in. Very long text is cut (and ends in …) so that the link still opens.
export const whatsapp = (text) => {
  const chars = [...text]; // whole characters, so a cut never splits an emoji
  while (encodeURIComponent(chars.join("")).length > 6000) chars.length -= 100;
  const body = chars.join("");
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body === text ? text : `${body}…`)}`;
};
export const whatsappHref = WHATSAPP ? whatsapp("Hi MAD Company, I would like to talk to your sales team.") : null;
export const telHref = PHONE ? `tel:${PHONE}` : null;
