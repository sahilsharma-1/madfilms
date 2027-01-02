"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "../home/content";
import SocialLinks from "../SocialLinks";
import { BOOKING_URL, BOOKING_LABEL } from "@/data/contact";

// Every target is a real route or a homepage anchor. Studio pages render this bar with no props (always dark);
// the homepage passes `adaptive` and the bar flips between dark and light depending on the section beneath it.
const LINKS = [
  { label: "Solutions", href: "/#custom" },
  { label: "What We Automate", href: "/#automate" },
  { label: "Packages", href: "/#packages" },
  { label: "Work", href: "/#work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
];
const SOLUTIONS = [
  { name: "AI Agents", line: "Custom agents for the work your teams do.", href: "/#workers" },
  { name: "Business Automation", line: "Workflows that take repetitive work off your team.", href: "/#automate" },
  { name: "SaaS & Software", line: "Products and software built around your business.", href: "/#packages" },
  { name: "Data & Intelligence", line: "Analytics and systems shaped around your data.", href: "/#custom" },
  { name: "Creative & Motion", line: "Motion, 3D, product films and creative technology.", href: "/#madfilms" },
  { name: "UGC & Content", line: "Creator content and stories for social channels.", href: "/#madfilms" },
];
// The whole bar has to fit on one line from 1024px. Text and padding grow at 1280px (xl) and 1360px (85rem).
const NAV_LINK = "whitespace-nowrap px-2 py-2 text-[13px] transition-colors xl:px-2.5 xl:text-sm min-[85rem]:px-4";
const EASE = [0.21, 0.47, 0.32, 0.98];
const DARK = { bar: "text-white", solid: "bg-[#05070b]/85", link: "text-white/75 hover:bg-white/10 hover:text-white", sub: "text-white/50", rule: "border-white/10", hover: "hover:bg-white/8", cta: "bg-white text-black hover:bg-[#dbeafe]", edge: "border-white/10" };
const LIGHT = { bar: "text-[#0f0e14]", solid: "bg-[#f7f6f3]/85", link: "text-black/65 hover:bg-black/5 hover:text-black", sub: "text-black/50", rule: "border-black/10", hover: "hover:bg-black/5", cta: "bg-[#0f0e14] text-white hover:bg-[#1d4ed8]", edge: "border-black/10" };

export default function Navbar({ adaptive = false }) {
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null); // "what" | "ind" | null
  const [mobile, setMobile] = useState(false);
  const header = useRef(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      if (!adaptive) return;
      const el = document.elementsFromPoint(window.innerWidth / 2, 40).find((n) => n.closest?.("[data-tone]"));
      const tone = el?.closest("[data-tone]")?.getAttribute("data-tone");
      if (tone) setLight(tone === "light");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [adaptive]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    const esc = (e) => { if (e.key === "Escape") { setMobile(false); setMenu(null); } };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [mobile]);

  const open = !!menu || mobile;
  const T = adaptive && light && !mobile ? LIGHT : DARK;
  const pickIndustry = (id) => { setMenu(null); setMobile(false); if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("mad:industry", { detail: id })); };

  const Trigger = ({ id, children }) => (
    <button onMouseEnter={() => setMenu(id)} onFocus={() => setMenu(id)} onClick={() => setMenu((m) => (m === id ? null : id))} aria-expanded={menu === id} aria-haspopup="true"
      className={`flex items-center gap-1 rounded-full ${NAV_LINK} ${T.link}`}>
      {children} <ChevronDown size={14} className={`transition-transform ${menu === id ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <header ref={header} className={`fixed inset-x-0 top-0 z-50 ${T.bar}`} onMouseLeave={() => setMenu(null)}>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}
        className={`border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 ${T.solid} ${T.edge}`}>
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 md:px-8 xl:px-12">
          <Link href="/" aria-label="MAD Company home" className="flex items-center">
            <Image src={adaptive && light && !mobile ? "/images/mad-logo-light.png" : "/images/mad-logo-dark.png"} alt="MAD" width={556} height={240} priority className="h-10 w-auto" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {LINKS.map((l) => (
              l.label === "Solutions" ? <Trigger key={l.label} id="what">{l.label}</Trigger> :
                <Link key={l.label} href={l.href} onMouseEnter={() => setMenu(null)} className={`rounded-full ${NAV_LINK} ${T.link}`}>{l.label}</Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <SocialLinks size={15} className="mr-1 hidden items-center xl:flex" linkClass={`grid h-9 w-8 place-items-center rounded-full transition-colors ${T.link}`} />
            <Link href="/madfilms" className="rounded-full border border-[#8f3dff] whitespace-nowrap px-3 py-2 text-[13px] font-semibold tracking-wide text-[#8f3dff] xl:px-3.5 xl:text-sm min-[85rem]:px-4 transition-colors hover:bg-[#8f3dff] hover:text-white">MAD FILMS</Link>
            {BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label={`${BOOKING_LABEL} (opens in a new tab)`} className={`whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium transition-colors xl:px-2.5 xl:text-sm min-[85rem]:px-3 ${T.link}`}>Book a 15-min call</a>}
            <Link href="/#contact" className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-medium xl:text-sm min-[85rem]:px-5 transition-colors ${T.cta}`}>
              Talk to MAD <span aria-hidden>→</span>
            </Link>
          </div>

          <button className="-mr-2 p-2 lg:hidden" onClick={() => setMobile((v) => !v)} aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}>
            {mobile ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop mega menu */}
        <div className="hidden lg:block" aria-hidden={!menu}>
          <AnimatePresence initial={false}>
            {menu && (
              <motion.div key="panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: EASE }} className="overflow-hidden">
                <div className={`mx-auto grid max-w-[90rem] grid-cols-[260px_1fr] gap-12 border-t px-12 py-9 ${T.rule}`}>
                  <p className={`max-w-[15rem] text-[1.05rem] leading-snug tracking-tight ${T.sub}`}>
                    {menu === "what" ? "One partner. From AI strategy to production." : "AI across every part of your business."}
                  </p>
                  <ul className="grid grid-cols-3 gap-x-6 gap-y-1">
                    {menu === "what" && SOLUTIONS.map((c) => (
                      <li key={c.name}>
                        <Link href={c.href} onClick={() => setMenu(null)} className={`group block rounded-xl px-4 py-3 transition-colors ${T.hover}`}>
                          <span className="flex items-center justify-between text-[15px] font-medium">{c.name}<ArrowUpRight size={14} className="opacity-0 transition group-hover:opacity-60" /></span>
                          <span className={`mt-0.5 block text-sm leading-snug ${T.sub}`}>{c.line}</span>
                        </Link>
                      </li>
                    ))}
                    {menu === "ind" && INDUSTRIES.map((c) => (
                      <li key={c.id}>
                        <Link href="/#workers" onClick={() => pickIndustry(c.id)} className={`group block rounded-xl px-4 py-3 transition-colors ${T.hover}`}>
                          <span className="flex items-center justify-between text-[15px] font-medium">{c.name}<ArrowUpRight size={14} className="opacity-0 transition group-hover:opacity-60" /></span>
                          <span className={`mt-0.5 block text-sm leading-snug ${T.sub}`}>{c.caps.slice(0, 2).join(", ")}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-[#05070b] px-6 pb-10 pt-6 text-white lg:hidden">
            <p className="mb-2 text-sm text-white/45">MAD Company</p>
            <ul>
              {LINKS.map((l, i) => (<motion.li key={l.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.025 * i, duration: 0.35 }} className="border-b border-white/10">
                <Link href={l.href} onClick={() => setMobile(false)} className="block py-3.5 text-xl font-medium tracking-tight">{l.label}</Link>
                {l.label === "Solutions" && <div className="grid grid-cols-2 gap-x-3 pb-3">{SOLUTIONS.map((s) => <Link key={s.name} href={s.href} onClick={() => setMobile(false)} className="py-2 text-sm text-white/65">{s.name}</Link>)}</div>}
              </motion.li>))}
            </ul>
            <Link href="/madfilms" onClick={() => setMobile(false)} className="mt-5 block rounded-full border border-[#8f3dff] py-3 text-center text-sm font-semibold text-[#8f3dff]">Explore MAD Films</Link>
            {BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMobile(false)} className="mt-5 block rounded-full border border-white/40 py-3 text-center text-sm font-semibold text-white">{BOOKING_LABEL}</a>}
            <Link href="/#contact" onClick={() => setMobile(false)} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-medium text-black">Talk to MAD <span aria-hidden>→</span></Link>
            <p className="mb-1 mt-8 text-sm text-white/45">Follow MAD Company</p>
            <SocialLinks size={20} className="-ml-3 flex items-center" linkClass="grid h-12 w-12 place-items-center text-white/80 transition-colors hover:text-white" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
