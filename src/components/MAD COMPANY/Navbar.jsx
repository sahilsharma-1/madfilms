"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { COMPANY_SERVICES } from "@/data/services";

const LINKS = [["AI Agents", "/agents"], ["MAD Films", "/studio/madfilms"], ["Work", "/#work"], ["Packages", "/#packages"], ["Contact", "/#contact"]];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    const esc = (e) => { if (e.key === "Escape") { setMenu(false); setMobile(false); } };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [mobile]);
  const shut = () => { setMenu(false); setMobile(false); };
  return (
    <header className={`s-nav ${scrolled || menu || mobile ? "is-solid" : ""}`} onMouseLeave={() => setMenu(false)}>
      <div className="s-wrap s-nav-bar">
        <Link href="/" onClick={shut} aria-label="MAD Company home"><Image src="/images/mad-logo-light.png" alt="MAD" width={531} height={240} preload className="s-nav-logo" /></Link>
        <nav aria-label="Primary">
          <button type="button" aria-expanded={menu} aria-controls="s-menu" onMouseEnter={() => setMenu(true)} onClick={() => setMenu((v) => !v)}>Services <ChevronDown size={15} aria-hidden /></button>
          {LINKS.map(([l, h]) => <Link key={l} href={h} onMouseEnter={() => setMenu(false)} onClick={shut}>{l}</Link>)}
        </nav>
        <Link href="/studio/madfilms#contact" onClick={shut} className="s-btn s-btn-navy s-nav-cta">Start a project <ArrowRight size={16} aria-hidden /></Link>
        <button type="button" className="s-nav-burger" onClick={() => setMobile((v) => !v)} aria-expanded={mobile} aria-label={mobile ? "Close menu" : "Open menu"}>{mobile ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      {menu && <div id="s-menu" className="s-menu"><ul className="s-wrap">{COMPANY_SERVICES.map((s) => <li key={s.title}><Link href={s.href} onClick={shut}><b>{s.title}</b><span>{s.line}</span></Link></li>)}</ul></div>}
      {mobile && <div className="s-sheet"><p>Services</p>{COMPANY_SERVICES.map((s) => <Link key={s.title} href={s.href} onClick={shut}>{s.title}</Link>)}<p>Company</p>{LINKS.slice(2).map(([l, h]) => <Link key={l} href={h} onClick={shut}>{l}</Link>)}<Link href="/studio/madfilms#contact" onClick={shut} className="s-btn s-btn-orange">Start a project</Link></div>}
    </header>
  );
}
