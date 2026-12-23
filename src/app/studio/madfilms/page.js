import { fontVars } from "@/app/fonts";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Timeline from "@/components/Studio/Timeline";
import Hero from "@/components/Studio/Hero";
import { Edit, Motion, Space, Social, Decks } from "@/components/Studio/Tracks";
import { Films, Work, Process } from "@/components/Studio/Showcase";
import { Explain, Plans } from "@/components/Studio/Explain";
import Enquiry from "@/components/Studio/Enquiry";
import "@/components/home/home.css";
import "@/components/Studio/studio.css";

const TITLE = "MAD Films";
const DESCRIPTION = "SaaS explainer videos, training videos, factory and industrial films and infographic animation from MAD Films, the video studio of MAD Company. Plus film, motion, 3D, social and design.";
export const metadata = {
  metadataBase: new URL("https://madcompany.in"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/studio/madfilms" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/studio/madfilms", images: ["/films/og.jpg"] },
};

// The page is a timeline. Section ids below are the ones listed in Studio/Timeline.jsx.
export default function MadfilmsPage() {
  return (
    <main className={`st ${fontVars}`}>
      <Navbar adaptive />
      <Hero />
      <Films />
      <Explain />
      <Edit />
      <Motion />
      <Space />
      <Social />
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
