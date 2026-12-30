import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fontVars } from "@/app/fonts";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import { VIDEOS, MONTHLY, EXTRAS, PRICE_FAQ, rupees } from "@/data/pricing";
import { EMAIL, WHATSAPP, SOCIAL_URLS } from "@/data/contact";
import "@/components/home/home.css";
import "@/components/Studio/studio.css";

const SITE = "https://madcompany.in";
const TITLE = "Video Pricing in India: Explainers, Training, Reels | MAD Films";
const DESCRIPTION = `Starting prices from MAD Films: 60 second explainers from ${rupees(VIDEOS[0].price)}, training videos from ${rupees(VIDEOS[2].price)} and monthly reel plans from ${rupees(MONTHLY[0].price)}. Fixed quote first.`;

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/pricing", images: ["/films/og.jpg"], type: "website", locale: "en_IN" },
};

const offer = (p, monthly) => ({
  "@type": "Offer", name: p.name, description: p.d, priceCurrency: "INR",
  priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "INR", [p.from ? "minPrice" : "price"]: p.price, ...(monthly && { unitCode: "MON" }) },
});
const jsonLd = [
  { "@context": "https://schema.org", "@type": "Service", name: "Video production", serviceType: "Video production", description: DESCRIPTION, url: `${SITE}/pricing`, areaServed: "Worldwide",
    provider: { "@type": "Organization", name: "MAD Company", url: SITE, email: EMAIL, sameAs: SOCIAL_URLS },
    offers: [...VIDEOS.map((p) => offer(p)), ...MONTHLY.map((p) => offer(p, true))] },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: PRICE_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "MAD Company", item: SITE },
    { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE}/pricing` },
  ] },
];

// Opens WhatsApp with the video named. Without a WhatsApp number it goes to the enquiry form.
function Ask({ about, className = "st-go", children }) {
  if (!WHATSAPP) return <Link href="/madfilms#contact" className={className}>{children}</Link>;
  const text = `Hi MAD Company, I would like a quote for ${about}.`;
  return <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
const askLabel = WHATSAPP ? "Ask on WhatsApp" : "Get a quote";

const Price = ({ p, monthly }) => (
  <p className="pr-price">{p.from && <span>from </span>}<b>{rupees(p.price)}</b>{monthly && <span> a month</span>}</p>
);

export default function PricingPage() {
  return (
    <main className={`st sv pr ${fontVars}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar adaptive />

      <section className="sv-hero" data-tone="dark" aria-labelledby="pr-h1">
        <div className="st-wrap">
          <p className="st-eyebrow">MAD Films pricing</p>
          <h1 id="pr-h1">What a video <em>costs.</em></h1>
          <p className="sv-lead">Starting prices for single videos and monthly plans. Tell us what you need and you get a fixed quote before any work starts.</p>
          <div className="sv-ctas">
            <Ask about="a video">{askLabel} <i><ArrowRight size={16} /></i></Ask>
            <a href="#monthly" className="sv-ghost">See monthly plans</a>
          </div>
        </div>
      </section>

      <section id="videos" className="st-sec pr-videos" data-tone="light" aria-labelledby="pr-videos-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Single videos</p><h2 id="pr-videos-t">Pay for <em>one video.</em></h2></div>
          <ul className="pr-list">
            {VIDEOS.map((p) => (
              <li key={p.name}>
                <div><p className="st-for">{p.for}</p><h3>{p.name}</h3><p>{p.d}</p></div>
                <ul className="pr-has">{p.has.map((h) => <li key={h}>{h}</li>)}</ul>
                <div className="pr-buy"><Price p={p} /><Ask about={p.ask}>{askLabel} <i><ArrowRight size={16} /></i></Ask></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="monthly" className="st-sec st-plans" data-tone="light" aria-labelledby="pr-monthly-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Monthly plans</p><h2 id="pr-monthly-t">New videos <em>every month.</em></h2></div>
          <ul className="st-plan-grid">
            {MONTHLY.map((p) => (
              <li key={p.name} className="st-plan">
                <p className="st-for">{p.for}</p>
                <h3>{p.name}</h3>
                <Price p={p} monthly />
                <p>{p.d}</p>
                <ul>{p.has.map((h) => <li key={h}>{h}</li>)}</ul>
                <Ask about={p.ask}>{askLabel} <i><ArrowRight size={16} /></i></Ask>
              </li>
            ))}
            <li className="st-plan">
              <p className="st-for">Bigger projects</p>
              <h3>A series or a film</h3>
              <p className="pr-price"><b>Fixed quote</b></p>
              <p>For work that needs its own plan. Send a short brief and we price it for you.</p>
              <ul>{["Training series with one look and voice", "Corporate and factory films", "Several languages", "Monthly mix of films and reels"].map((h) => <li key={h}>{h}</li>)}</ul>
              <Ask about="a bigger project">{askLabel} <i><ArrowRight size={16} /></i></Ask>
            </li>
          </ul>
        </div>
      </section>

      <section className="st-sec sv-steps pr-extras" data-tone="dark" aria-labelledby="pr-extras-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Not included</p><h2 id="pr-extras-t">What <em>costs extra.</em></h2></div>
          <p className="pr-note">If you need any of these, your quote shows the price before work starts.</p>
          <dl>{EXTRAS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>

      <section className="st-sec sv-faq" data-tone="light" aria-labelledby="pr-faq-t">
        <div className="st-wrap sv-faq-grid">
          <div><p className="st-eyebrow">Questions</p><h2 id="pr-faq-t">Before <em>you ask.</em></h2></div>
          <div>{PRICE_FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className="st-sec sv-more" data-tone="light" aria-labelledby="pr-more-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Compare first</p><h2 id="pr-more-t">What other studios <em>charge.</em></h2></div>
          <ul className="sv-more-grid">
            <li><Link href="/blog/explainer-video-cost-india"><span>Price guide</span><b>Explainer videos in India</b><ArrowRight size={18} /></Link></li>
            <li><Link href="/blog/corporate-training-video-cost-india"><span>Price guide</span><b>Training videos in India</b><ArrowRight size={18} /></Link></li>
            <li><Link href="/madfilms#films"><span>Our work</span><b>Watch our films</b><ArrowRight size={18} /></Link></li>
          </ul>
          <div className="sv-end"><p>Need AI agents or automation instead of a video?</p><Link href="/#packages" className="st-go">See automation packages <i><ArrowRight size={16} /></i></Link></div>
        </div>
      </section>

      <div className="mx st-foot"><Footer films /></div>
    </main>
  );
}
