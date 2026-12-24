import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa6";
import { SOCIAL } from "@/data/contact";

/* MAD Company's social pages as icon links. Used in the menu, the footer and the homepage hero.
   Each opens in a new tab and has its own accessible name. */
const ITEMS = [
  { icon: FaInstagram, label: "Instagram", href: SOCIAL.instagram },
  { icon: FaLinkedin, label: "LinkedIn", href: SOCIAL.linkedin },
  { icon: FaFacebook, label: "Facebook", href: SOCIAL.facebook },
  { icon: FaYoutube, label: "YouTube", href: SOCIAL.youtube },
].filter((s) => s.href);

export default function SocialLinks({ size = 17, className = "", linkClass = "", style, label = "MAD Company on social media" }) {
  if (!ITEMS.length) return null;
  return (
    <ul aria-label={label} className={className}>
      {ITEMS.map(({ icon: Icon, label: name, href }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`MAD Company on ${name} (opens in a new tab)`} title={name} className={linkClass} style={style}>
            <Icon size={size} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
