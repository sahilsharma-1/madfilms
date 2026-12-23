import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Timeline from "@/components/Studio/Timeline";
import Hero from "@/components/Studio/Hero";
import { Edit, Motion, Space, Social, Decks } from "@/components/Studio/Tracks";
import { Films, Work, Process } from "@/components/Studio/Showcase";
import Enquiry from "@/components/Studio/Enquiry";
import "@/components/home/home.css";
import "@/components/Studio/studio.css";

const display = Bricolage_Grotesque({ variable: "--font-st-display", subsets: ["latin"], axes: ["wdth", "opsz"] });
const text = Instrument_Sans({ variable: "--font-st-text", subsets: ["latin"] });

const TITLE = "MAD Films";
const DESCRIPTION = "Film, motion, 3D, social and design from MAD Company. We make ideas move.";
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
    <main className={`st ${display.variable} ${text.variable}`}>
      <Navbar adaptive />
      <Hero />
      <Edit />
      <Motion />
      <Space />
      <Social />
      <Decks />
      <Films />
      <Work />
      <Process />
      <Enquiry />
      <div className="mx st-foot"><Footer /></div>
      <Timeline />
    </main>
  );
}
