import Link from "next/link";
import { EMAIL, SOCIAL } from "@/data/contact";
import SocialLinks from "@/components/SocialLinks";
import { INDUSTRIES } from "@/data/industries";

const COMPANY = [["Work", "/#work"], ["About", "/#about"], ["Pricing", "/pricing"], ["Blog", "/blog"], ["Careers", `mailto:${EMAIL}?subject=Careers`], ["Contact", "/#contact"]];
const SOLUTIONS = [
  ["AI Agents", "/#workers"],
  ["Business Automation", "/#automate"],
  ["SaaS & Software", "/#packages"],
  ["Data & Intelligence", "/#custom"],
  ["Creative & Motion", "/#madfilms"],
  ["UGC & Content", "/#madfilms"],
];

// MAD Films page only: keep the footer about video work, not the AI industries list.
const FILM_SERVICES = [["SaaS explainers", "/madfilms/saas-explainer-videos"], ["Training videos", "/madfilms/training-videos"], ["Corporate films", "/madfilms/corporate-films"], ["Motion graphics", "/madfilms/motion-graphics"], ["Our work", "/madfilms#films"], ["Packages", "/madfilms#plans"], ["Contact", "/madfilms#contact"], ["YouTube channel", SOCIAL.youtube]];
const FILM_STUDIO = [["Film & edit", "/madfilms#edit"], ["Motion", "/madfilms#motion"], ["3D & AI", "/madfilms#space"], ["Social & UGC", "/madfilms#social"], ["Decks & design", "/madfilms#decks"]];

const Col = ({ title, children }) => (
  <nav aria-label={title}>
    <p className="mx-small mb-5">{title}</p>
    <ul className="space-y-3">{children}</ul>
  </nav>
);
const A = ({ href, children }) => (<li><Link href={href} className="text-[.95rem] transition-colors hover:text-white" style={{ color: "var(--soft)" }}>{children}</Link></li>);

export default function Footer({ films = false }) {
  return (
    <footer data-tone="dark" className="mx-dark relative overflow-hidden">
      <div className="mx-wrap pt-8">
        <div className="grid gap-12 border-t py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]" style={{ borderColor: "var(--line)" }}>
          <div>
            <p className="max-w-[16rem] text-[1.35rem] leading-snug tracking-tight">{films ? "SaaS explainers, training videos, corporate films and motion graphics from MAD Films." : "Technology and creative systems for the work your business needs done."}</p>
            <a href={`mailto:${EMAIL}`} className="mt-6 inline-block text-[.95rem] underline underline-offset-4" style={{ color: "var(--soft)" }}>{EMAIL}</a>
            <SocialLinks className="mt-6 flex items-center gap-1" linkClass="grid h-10 w-10 place-items-center transition-colors hover:text-white" style={{ color: "var(--mute)" }} />
          </div>
          {films ? <>
            <Col title="MAD Films">{FILM_SERVICES.map(([label, href]) => <A key={label} href={href}>{label}</A>)}</Col>
            <Col title="Studio">{FILM_STUDIO.map(([label, href]) => <A key={label} href={href}>{label}</A>)}</Col>
          </> : <>
            <Col title="Solutions">{SOLUTIONS.map(([label, href]) => <A key={label} href={href}>{label}</A>)}</Col>
            <Col title="Industries">{INDUSTRIES.filter((s) => s.id !== "all").slice(0, 7).map((s) => <A key={s.id} href="/#workers">{s.label}</A>)}</Col>
          </>}
          <Col title="Company">{COMPANY.map(([l, h]) => <A key={l} href={h}>{l}</A>)}</Col>
        </div>
      </div>
      <div aria-hidden className="mx-wrap select-none">
        <p className="-mb-[.16em] text-center font-medium leading-[.8] tracking-[-.07em]" style={{ fontSize: "clamp(9rem, 34vw, 34rem)", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,.2)" }}>MAD</p>
      </div>
      <div className="mx-wrap relative pb-8 pt-6">
        <p className="mx-small">&copy; {new Date().getFullYear()} MAD Company</p>
      </div>
    </footer>
  );
}
