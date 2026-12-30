import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WHATSAPP } from "@/data/contact";
import { SALE, rupees } from "@/data/pricing";

/* Small pieces shared by the pricing page and its tabs. */

// Opens WhatsApp with `text` typed in. Without a WhatsApp number it goes to the enquiry form.
export function Ask({ text, children }) {
  const inside = <>{children || (WHATSAPP ? "Ask on WhatsApp" : "Get a quote")} <i><ArrowRight size={16} /></i></>;
  if (!WHATSAPP) return <Link href="/madfilms#contact" className="st-go">{inside}</Link>;
  return <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className="st-go">{inside}</a>;
}

// Today's price and, during the sale, what it costs afterwards: after the first months of a plan, or after the sale.
export function Price({ p }) {
  const per = p.monthly ? " a month" : "";
  return (
    <div className="pr-price">
      <p className="pr-now">{p.from && <span>from </span>}<b>{rupees(p.now)}</b>{per && <span>{per}</span>}</p>
      {p.later && (
        <p className={`pr-later${p.monthly ? " pr-later-plan" : ""}`}>
          <strong>{SALE.name} price</strong> {p.monthly ? `First ${SALE.months} months, then ` : ""}{p.from ? "from " : ""}{rupees(p.later)}{p.monthly ? "" : ` after ${p.until}`}
        </p>
      )}
    </div>
  );
}

export const Has = ({ items }) => <ul className="pr-has">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

export function Plan({ p }) {
  return (
    <article className="pr-card">
      <p className="st-for">{p.for}</p>
      <h3>{p.name}</h3>
      <Price p={p} />
      <p className="pr-text">{p.text}</p>
      <Has items={p.has} />
      <Ask text={p.msg} />
    </article>
  );
}
