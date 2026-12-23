import Image from "next/image";
import Link from "next/link";
import { FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa6";
import { ArrowRight } from "lucide-react";
import { EMAIL, SOCIAL, mailto } from "@/data/contact";
import { VIDEO_SERVICES } from "@/data/services";

// Profile URLs come from src/data/contact.js. Empty ones are not rendered.
const SOCIALS = [[FaInstagram, "Instagram", SOCIAL.instagram], [FaLinkedin, "LinkedIn", SOCIAL.linkedin], [FaYoutube, "YouTube", SOCIAL.youtube]].filter((s) => s[2]);
const COLS = [
  ["Services", [["AI Agents", "/agents"], ["Automation", "/studio/automate"], ["Software & SaaS", "/#packages"], ["MAD Films", "/studio/madfilms"], ["AR, VR & 3D", "/studio/reality"]]],
  ["Video", VIDEO_SERVICES.map((v) => [v.title, `/studio/madfilms#video-${v.id}`])],
  ["Company", [["Work", "/#work"], ["Packages", "/#packages"], ["How we work", "/#process"], ["Careers", mailto("Careers")], ["Contact", "/#contact"]]],
];

export default function Footer() {
  return (
    <footer className="s-foot"><div className="s-wrap">
      <div className="s-foot-grid">
        <div>
          <Image src="/images/mad-logo-light.png" alt="MAD" width={531} height={240} className="s-foot-logo" />
          <p>AI, software and film for businesses, made by one team.</p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          {SOCIALS.length > 0 && <div className="s-social">{SOCIALS.map(([Icon, l, h]) => <a key={l} href={h} aria-label={l} target="_blank" rel="noopener noreferrer"><Icon size={16} /></a>)}</div>}
        </div>
        {COLS.map(([t, links]) => <nav key={t} aria-label={t}><b>{t}</b><ul>{links.map(([l, h]) => <li key={l}>{h.startsWith("mailto") ? <a href={h}>{l}</a> : <Link href={h}>{l}</Link>}</li>)}</ul></nav>)}
        <div className="s-foot-cta"><b>Let&rsquo;s create together</b><p>Have a project in mind? We&rsquo;d love to hear from you.</p><Link href="/studio/madfilms#contact" className="s-btn s-btn-navy">Start a project <ArrowRight size={17} aria-hidden /></Link></div>
      </div>
      <p className="s-foot-end">&copy; {new Date().getFullYear()} MAD Company. All rights reserved.</p>
    </div></footer>
  );
}
