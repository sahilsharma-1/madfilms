// One place for every contact detail on the site. Fill in the empty ones and the buttons appear by themselves.
export const EMAIL = "hello@madcompany.in";
export const BOOKING_URL = ""; // e.g. "https://calendly.com/your-name/intro-call". Empty: "Schedule a call" opens an email instead.
export const WHATSAPP = "";    // digits only with country code, e.g. "919876543210". Empty: no WhatsApp link is shown.
export const YOUTUBE = "https://www.youtube.com/@whitehorseproduction-c3b"; // MAD Films' YouTube channel (named WhiteHorse on YouTube)
export const SOCIAL = { linkedin: "", youtube: YOUTUBE, instagram: "" }; // full profile URLs. Empty ones are not shown.

export const mailto = (subject, body) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
export const callHref = BOOKING_URL || mailto("Schedule a call");
export const whatsappHref = WHATSAPP ? `https://wa.me/${WHATSAPP}` : null;
