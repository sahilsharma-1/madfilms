import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fontVars } from "@/app/fonts";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Poster from "@/components/Pricing/Poster";
import PlanTabs from "@/components/Pricing/PlanTabs";
import { Ask, Has, Price } from "@/components/Pricing/Bits";
import { REEL_PLANS, LANDSCAPE_PLANS, COMBO, VIDEOS, EXTRAS, SALE, SALE_UNTIL_FULL, priceFaq, priced, rupees, saleOn } from "@/data/pricing";
import { EMAIL, SOCIAL_URLS } from "@/data/contact";
import "@/components/home/home.css";
import "@/components/Studio/studio.css";
import "@/components/Pricing/pricing.css";

// Built on every visit, so that the sale ends on time and no visitor is served a stored page with old prices.
export const dynamic = "force-dynamic";

const SITE = "https://madcompany.in";
const TITLE = "Video Pricing in India: Explainers, Training, Reels | MAD Films";

const describe = (on) => {
  const [explainer, reels, wide] = [VIDEOS[0], REEL_PLANS[0], LANDSCAPE_PLANS[0]].map((p) => rupees(priced(p, on).now));
  return `${on ? `${SALE.name} sale, at least ${Math.round(SALE.off * 100)}% off until ${SALE_UNTIL_FULL}. ` : ""}60 second explainers from ${explainer}, 6 reels a month for ${reels} and landscape videos from ${wide} a month.`;
};

export async function generateMetadata() {
  const description = describe(saleOn());
  return {
    title: { absolute: TITLE },
    description,
    alternates: { canonical: "/pricing" },
    openGraph: { title: TITLE, description, url: "/pricing", images: ["/films/og.jpg"], type: "website", locale: "en_IN" },
  };
}

const offer = (p) => ({
  "@type": "Offer", name: p.name, description: p.text, priceCurrency: "INR", ...(p.later && { priceValidUntil: SALE.lastDay }),
  priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "INR", [p.from ? "minPrice" : "price"]: p.now, ...(p.monthly && { unitCode: "MON", ...(p.later && { billingDuration: SALE.months }) }) },
});

const REEL_COVERS = [["mummy-ka-call", "Mummy ka call"], ["haridwar", "Haridwar ke bahane"], ["chhota-change", "Bas ek chhota sa change"], ["ek-feature", "50 features, 1 video"]];
const FILM_FRAMES = [["750621517", "Console, an isometric explainer"], ["1171502135", "mCURA, a healthcare teaser"]];

export default function PricingPage() {
  const on = saleOn();
  const [reels, landscape, videos] = [REEL_PLANS, LANDSCAPE_PLANS, VIDEOS].map((list) => list.map((p) => priced(p, on)));
  const combo = priced(COMBO, on);
  const faq = priceFaq(on);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Service", name: "Video production", serviceType: "Video production", description: describe(on), url: `${SITE}/pricing`, areaServed: "Worldwide",
      provider: { "@type": "Organization", name: "MAD Company", url: SITE, email: EMAIL, sameAs: SOCIAL_URLS },
      offers: [...reels, ...landscape, combo, ...videos].map(offer) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "MAD Company", item: SITE },
      { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE}/pricing` },
    ] },
  ];
  const tabs = [
    { id: "reels", label: "Reels", hint: "Vertical, for Instagram and Shorts", plans: reels,
      media: REEL_COVERS.map(([f, t]) => ({ src: `/reels/${f}.webp`, alt: `Cover of the reel ${t}`, w: 360, h: 640 })),
      caption: "Reels from our own Instagram.", href: "/madfilms#reels", link: "Watch our reels" },
    { id: "landscape", label: "Landscape videos", hint: "Wide, for SaaS, pitches and websites", plans: landscape,
      media: FILM_FRAMES.map(([id, t]) => ({ src: `/films/${id}.webp`, alt: `Frame from ${t}`, w: 1280, h: 720 })),
      caption: "Console and mCURA, from our work.", href: "/madfilms#films", link: "Watch our films" },
  ];

  return (
    <main className={`st sv pr ${fontVars}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar adaptive />

      {on ? <Poster picks={[reels[0], landscape[1], videos[0]]} /> : (
        <section className="sv-hero" data-tone="dark" aria-labelledby="pr-h1">
          <div className="st-wrap">
            <p className="st-eyebrow">MAD Films pricing</p>
            <h1 id="pr-h1">What a video <em>costs.</em></h1>
            <p className="sv-lead">Monthly plans and single videos. Tell us what you need and you get a fixed quote before any work starts.</p>
            <div className="sv-ctas"><Ask text="Hi MAD Company, I would like a quote for a video." /><a href="#videos" className="sv-ghost">See single videos</a></div>
          </div>
        </section>
      )}

      <section id="monthly" className="st-sec pr-monthly" data-tone="light" aria-labelledby="pr-monthly-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Monthly plans</p><h2 id="pr-monthly-t">New videos <em>every month.</em></h2></div>
          <PlanTabs tabs={tabs} />
          <div className="pr-pair">
            <article className="pr-combo">
              <div><p className="st-for">{combo.for}</p><h3>{combo.name}</h3><p className="pr-text">{combo.text}</p><Price p={combo} /><Ask text={combo.msg} /></div>
              <Has items={combo.has} />
            </article>
            <article className="pr-card pr-quote">
              <p className="st-for">Bigger projects</p>
              <h3>A series or a film</h3>
              <p className="pr-text">Training series, corporate and factory films, or several languages. Send a short brief and you get a fixed quote.</p>
              <Ask text="Hi MAD Company, I would like a quote for a bigger project." />
            </article>
          </div>
        </div>
      </section>

      <section id="videos" className="st-sec pr-videos" data-tone="light" aria-labelledby="pr-videos-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Single videos</p><h2 id="pr-videos-t">Pay for <em>one video.</em></h2></div>
          <ul className="pr-list">
            {videos.map((p) => (
              <li key={p.name}>
                <div><p className="st-for">{p.for}</p><h3>{p.name}</h3><p className="pr-text">{p.text}</p></div>
                <Has items={p.has} />
                <div className="pr-buy"><Price p={p} /><Ask text={p.msg} /></div>
              </li>
            ))}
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
          <div>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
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
