import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Hero from "@/components/Site/Hero";
import Band from "@/components/Site/Band";
import { Btn, Cards, Strip } from "@/components/Site/ui";
import { Automate, CustomAI, Packages, Work, Process, RoiAndContact } from "@/components/home3/Home3";
import { COMPANY_SERVICES } from "@/data/services";
import { FILMS } from "@/data/films";
import "@/components/home2/home2.css";

const SITE = "https://www.madcompany.in";
const TITLE = "MAD Company | AI and creative systems for business";
const DESCRIPTION = "MAD builds custom AI agents, automation systems, software and creative technology around the way your business works.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["MAD Company", "AI agents", "business automation", "software", "video production", "MAD Films"],
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE, siteName: "MAD Company", type: "website", locale: "en_IN", images: ["/films/og.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const jsonLd = [
  { "@context": "https://schema.org", "@type": "Organization", name: "MAD Company", url: SITE, description: DESCRIPTION, email: "hello@madcompany.in" },
  { "@context": "https://schema.org", "@type": "WebSite", name: "MAD Company", url: SITE },
];
const film = FILMS.find((f) => f.id === "1215370497");

export default function Home() {
  return (
    <main className="s h2 m3-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#services" className="s-skip">Skip to content</a>
      <Navbar />
      <Hero label="AI agents · Automation · Software · Film" title="AI that works" accent="for your business."
        lead="We build custom AI agents, software and film around your data, your tools and the way your team works."
        cta={["See what we automate", "#automate"]} film={film} noteTop="Work, handled" note="Your team approves every step"
        reel={[{ i: "/media/1.jpg", pos: "70% 30%" }]} />
      <Cards title="One team for technology and story." lead="Start with one service, or let us join them up." items={COMPANY_SERVICES} />
      <Automate />
      <CustomAI />
      <Packages />
      <Band label="MAD Films" title={<>Stories that <em>move people.</em></>} lead="Brand films, social ads, 3D, explainers and AI video from our own studio." img="/media/12.jpg" film={FILMS[0]}>
        <Btn href="/studio/madfilms#services">See all video services</Btn>
      </Band>
      <Work />
      <Process />
      <Strip items={[["Layers", "End to end", "From first idea to launch."], ["Sparkles", "Creative and technology", "One team for both."], ["Users", "People in control", "Your team approves the work."]]} />
      <RoiAndContact />
      <Footer />
    </main>
  );
}
