import { FaWhatsapp } from "react-icons/fa6";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, telHref, whatsappHref } from "@/data/contact";

/* Floating WhatsApp and call buttons for the sales team, on every page (added in the root layout).
   Plain links, no script. Styles are in globals.css under .mc-sales. */
export default function SalesContact() {
  if (!whatsappHref && !telHref) return null;
  return (
    <aside className="mc-sales" aria-label="Talk to MAD Company's sales team">
      <span className="mc-sales-tag">Sales team</span>
      {whatsappHref && (
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mc-sales-btn mc-sales-wa" aria-label="WhatsApp MAD Company's sales team (opens WhatsApp)">
          <FaWhatsapp size={22} aria-hidden /><span className="mc-sales-txt">WhatsApp</span>
        </a>
      )}
      {telHref && (
        <a href={telHref} className="mc-sales-btn mc-sales-call" aria-label={`Call MAD Company's sales team on ${PHONE_DISPLAY}`}>
          <Phone size={19} aria-hidden /><span className="mc-sales-txt">{PHONE_DISPLAY}</span>
        </a>
      )}
    </aside>
  );
}
