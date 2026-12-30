import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { fontVars } from "@/app/fonts";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import SamplePlayer from "@/components/Studio/SamplePlayer";
import { SERVICES, serviceBySlug } from "@/data/services";
import { FILMS } from "@/data/films";
import { PHOTOS } from "@/data/photos";
import { EMAIL, YOUTUBE, SOCIAL_URLS, BOOKING_URL, BOOKING_LABEL } from "@/data/contact";
import "@/components/home/home.css";
import "@/components/Studio/studio.css";

const SITE = "https://madcompany.in";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }) {
  const { service } = await params;
  const s = serviceBySlug(service);
  if (!s) return {};
  const url = `/madfilms/${s.slug}`;
  return {
    title: `${s.title} | MAD Films`,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { title: `${s.title} | MAD Films`, description: s.description, url, images: ["/films/og.jpg"], type: "website", locale: "en_IN" },
  };
}

export default async function ServicePage({ params }) {
  const { service } = await params;
  const s = serviceBySlug(service);
  if (!s) notFound();
  const photo = PHOTOS[s.photo];
  const films = [...(s.youtube || []), ...s.samples.map((id) => FILMS.find((f) => f.id === id)).filter(Boolean)];
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  const nestle = films.some((f) => f.title.includes("Nestl"));
  const yt = films.some((f) => f.yt);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Service", name: s.title, serviceType: s.name, description: s.description, url: `${SITE}/madfilms/${s.slug}`, areaServed: "Worldwide", provider: { "@type": "Organization", name: "MAD Company", url: SITE, email: EMAIL, sameAs: SOCIAL_URLS } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "MAD Company", item: SITE },
      { "@type": "ListItem", position: 2, name: "MAD Films", item: `${SITE}/madfilms` },
      { "@type": "ListItem", position: 3, name: s.name, item: `${SITE}/madfilms/${s.slug}` },
    ] },
  ];

  return (
    <main className={`st sv ${fontVars}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar adaptive />

      <section className="sv-hero" data-tone="dark" aria-labelledby="sv-h1">
        <div className="st-wrap sv-hero-grid">
          <div>
            <nav aria-label="Breadcrumb" className="sv-crumbs"><Link href="/madfilms">MAD Films</Link><span aria-hidden>/</span><span>{s.name}</span></nav>
            <p className="st-eyebrow">{s.for}</p>
            <h1 id="sv-h1">{s.h1[0]} <em>{s.h1[1]}</em></h1>
            <p className="sv-lead">{s.lead}</p>
            <div className="sv-ctas">
              <Link href="/madfilms#contact" className="st-go">Get a quote <i><ArrowRight size={16} /></i></Link>
              {BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sv-ghost">{BOOKING_LABEL}</a>}
              {films.length > 0 && <a href="#samples" className="sv-ghost">Watch samples</a>}
            </div>
          </div>
          <div className="sv-photo">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="st-sec sv-body" data-tone="light" aria-label={`About ${s.name}`}>
        <div className="st-wrap sv-cols">
          <div><p className="st-eyebrow">Good for</p><ul className="sv-list">{s.good.map((g) => <li key={g}>{g}</li>)}</ul></div>
          <div><p className="st-eyebrow">What you get</p><ul className="sv-list">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul></div>
          <p className="sv-also">{s.also}</p>
        </div>
      </section>

      {films.length > 0 && (
        <section id="samples" className="st-sec sv-samples" data-tone="light" aria-labelledby="sv-samples-t">
          <div className="st-wrap">
            <div><p className="st-eyebrow">Samples</p><h2 id="sv-samples-t">Press play, <em>right here.</em></h2></div>
            <div className="sv-player-grid">{films.map((f) => <SamplePlayer key={f.id || f.yt} film={f} />)}</div>
            {s.note && <p className="st-small">{s.note}</p>}
            {yt && YOUTUBE && <p className="st-small"><a href={YOUTUBE} target="_blank" rel="noopener noreferrer">More on our YouTube channel</a></p>}
            {nestle && <p className="st-small">Nestlé work was made by a member of the MAD team as Multimedia Specialist. It does not imply a current engagement or endorsement.</p>}
          </div>
        </section>
      )}

      <section className="st-sec sv-steps" data-tone="dark" aria-labelledby="sv-steps-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">How it works</p><h2 id="sv-steps-t">From brief <em>to final cut.</em></h2></div>
          <ol>{[["Brief", "You tell us the audience, the goal and the date."], ["Script", "We write the script and storyboard with you."], ["Make", "We film, design and animate."], ["Review", "You leave notes on the cut. We tighten it."], ["Deliver", "Final files in every format you need."]].map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="st-sec sv-faq" data-tone="light" aria-labelledby="sv-faq-t">
        <div className="st-wrap sv-faq-grid">
          <div><p className="st-eyebrow">Questions</p><h2 id="sv-faq-t">Good to <em>know.</em></h2></div>
          <div>{s.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className="st-sec sv-more" data-tone="light" aria-labelledby="sv-more-t">
        <div className="st-wrap">
          <div><p className="st-eyebrow">Also from MAD Films</p><h2 id="sv-more-t">Other ways <em>we help.</em></h2></div>
          <ul className="sv-more-grid">{others.map((o) => <li key={o.slug}><Link href={`/madfilms/${o.slug}`}><span>{o.for}</span><b>{o.name}</b><ArrowRight size={18} /></Link></li>)}</ul>
          <div className="sv-end"><p>Tell us what you need explained. We reply with a plan and a fixed quote. <Link href="/pricing" className="sv-prices">See starting prices</Link></p><Link href="/madfilms#contact" className="st-go">Start a project <i><ArrowRight size={16} /></i></Link>{BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sv-book">or {BOOKING_LABEL.toLowerCase()}</a>}</div>
        </div>
      </section>

      <div className="mx st-foot"><Footer films /></div>
    </main>
  );
}
