import Image from "next/image";
import Link from "next/link";
import { AppWindow, ArrowRight, Bot, Box, ChartNoAxesCombined, Clapperboard, Glasses, Headphones, Layers, Package, Plus, RefreshCw, RotateCw, Scan, Smartphone, Sparkles, Target, TrendingUp, Users, Video, Workflow } from "lucide-react";
import { BOOKING_URL, callHref, mailto } from "@/data/contact";

const ICONS = { AppWindow, Bot, Box, ChartNoAxesCombined, Clapperboard, Glasses, Headphones, Layers, Package, RefreshCw, RotateCw, Scan, Smartphone, Sparkles, Target, TrendingUp, Users, Video, Workflow };

export function Btn({ href, kind = "navy", children }) {
  const C = href.startsWith("/") ? Link : "a";
  return <C href={href} className={`s-btn s-btn-${kind}`}>{children} <ArrowRight size={17} aria-hidden /></C>;
}

export function Head({ id, label, title, lead }) {
  return (
    <div className="s-head"><div><p className="s-eyebrow">{label}</p><h2 id={id}>{title}</h2></div>{lead && <p>{lead}</p>}</div>
  );
}

/** Photo cards. Without an href the card is plain text, so it never looks clickable when it is not. */
export function Cards({ id = "services", label = "Our services", title, lead, items }) {
  return (
    <section id={id} className="s-sec" aria-labelledby={`${id}-t`}>
      <div className="s-wrap">
        <Head id={`${id}-t`} label={label} title={title} lead={lead} />
        <ul className="s-cards">
          {items.map((c) => {
            const Icon = ICONS[c.icon];
            const body = (<>
              <span className="s-card-img"><Image src={c.img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" /></span>
              <span className="s-card-copy"><Icon size={24} strokeWidth={1.6} aria-hidden /><b>{c.title}</b><span>{c.line}</span>{c.href && <i aria-hidden><ArrowRight size={17} /></i>}</span>
            </>);
            return <li key={c.title}>{c.href ? (c.href.startsWith("/") ? <Link href={c.href} className="s-card">{body}</Link> : <a href={c.href} className="s-card">{body}</a>) : <div className="s-card">{body}</div>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

export function Rows({ id, label, title, lead, items, ordered = false }) {
  const L = ordered ? "ol" : "ul";
  return (
    <section id={id} className="s-sec" aria-labelledby={`${id}-t`}>
      <div className="s-wrap"><Head id={`${id}-t`} label={label} title={title} lead={lead} />
        <L className="s-rows">{items.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</L></div>
    </section>
  );
}

export function Steps({ id = "process", label = "How it works", title, items }) {
  return (
    <section id={id} className="s-sec s-tint" aria-labelledby={`${id}-t`}>
      <div className="s-wrap"><Head id={`${id}-t`} label={label} title={title} />
        <ol className="s-steps">{items.map(([t, d], k) => <li key={t}><span>{k + 1}</span><b>{t}</b><p>{d}</p></li>)}</ol></div>
    </section>
  );
}

export const Tools = ({ items }) => (
  <section className="s-tools" aria-label="Tools we work with"><div className="s-wrap"><p className="s-eyebrow">Tools we work with</p><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></div></section>
);

export function Faq({ title, items }) {
  return (
    <section id="faq" className="s-sec" aria-labelledby="faq-t"><div className="s-wrap s-faq"><Head id="faq-t" label="Questions" title={title} />
      <div>{items.map(([q, a]) => <details key={q}><summary>{q}<Plus size={20} aria-hidden /></summary><p>{a}</p></details>)}</div></div></section>
  );
}

export function Strip({ items }) {
  return (
    <section className="s-strip" aria-label="How MAD works with you"><ul className="s-wrap">{items.map(([icon, t, d]) => { const Icon = ICONS[icon]; return <li key={t}><i aria-hidden><Icon size={22} strokeWidth={1.7} /></i><div><b>{t}</b><p>{d}</p></div></li>; })}</ul></section>
  );
}

export function Cta({ title, lead, subject = "Start a project" }) {
  return (
    <section id="contact" className="s-sec" aria-labelledby="contact-t"><div className="s-wrap"><div className="s-cta">
      <h2 id="contact-t">{title}</h2><p>{lead}</p>
      <div className="s-actions"><Btn href={mailto(subject)} kind="orange">Start a project</Btn><a href={callHref} className="s-btn s-btn-line" {...(BOOKING_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Schedule a call</a></div>
    </div></div></section>
  );
}
