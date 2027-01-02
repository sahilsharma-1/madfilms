import { fontVars } from "@/app/fonts";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Timeline from "@/components/Studio/Timeline";
import Hero from "@/components/Studio/Hero";
import { Motion, Space, Decks } from "@/components/Studio/Tracks";
import { Social, Reels, Films, Edit } from "@/components/Studio/Rails";
import { Work, Process } from "@/components/Studio/Showcase";
import { Explain, Plans } from "@/components/Studio/Explain";
import Enquiry from "@/components/Studio/Enquiry";
import PeopleAtWork from "@/components/PeopleAtWork";
import { SERVICES } from "@/data/services";
import { SOCIAL_URLS } from "@/data/contact";
import "@/components/home/home.css";
import "@/components/Studio/studio.css";

const TITLE = "MAD Films | SaaS Explainer, Training Video and Corporate Film Production";
const DESCRIPTION = "MAD Films is a video production studio in India for SaaS explainer videos, corporate training videos, corporate and industrial films, and motion graphics and infographic animation.";
const SITE = "https://madcompany.in";
const jsonLd = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: "MAD Films", url: `${SITE}/madfilms`, description: DESCRIPTION,
  parentOrganization: { "@type": "Organization", name: "MAD Company", url: SITE }, areaServed: "Worldwide",
  sameAs: SOCIAL_URLS,
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Video production", itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${SITE}/madfilms/${s.slug}` } })) },
};
export const metadata = {
  metadataBase: new URL("https://madcompany.in"),
  title: { absolute: TITLE },
  keywords: ["SaaS explainer video", "corporate training video production", "training video company India", "corporate film production", "industrial video", "factory video", "motion graphics", "infographic video", "MAD Films"],
  description: DESCRIPTION,
  alternates: { canonical: "/madfilms" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/madfilms", images: ["/films/og.jpg"] },
};

// The page is a timeline. Section ids below are the ones listed in Studio/Timeline.jsx.
export default function MadfilmsPage() {
  return (
    <main className={`st ${fontVars}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar adaptive />
      <Hero />
      <Social />
      <Reels />
      <Films />
      <Explain />
      <PeopleAtWork set="films" />
      <Edit />
      <Motion />
      <Space />
      <Decks />
      <Work />
      <Process />
      <Plans />
      <Enquiry />
      <div className="mx st-foot"><Footer films /></div>
      <Timeline />
    </main>
  );
}
