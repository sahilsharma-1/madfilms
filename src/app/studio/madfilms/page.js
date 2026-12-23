import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Hero from "@/components/Site/Hero";
import { Strip } from "@/components/Site/ui";
import VideoServices from "@/components/Studio/VideoServices";
import { Edit, Lab, Social, Decks } from "@/components/Studio/Tracks";
import { Films, Work, Process } from "@/components/Studio/Showcase";
import Enquiry from "@/components/Studio/Enquiry";
import { FILMS } from "@/data/films";
import "@/components/Studio/studio.css";

const TITLE = "MAD Films";
const DESCRIPTION = "Brand films, UGC, social ads, 3D, explainers, corporate and AI video from MAD Company.";
export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/studio/madfilms" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/studio/madfilms", images: ["/films/og.jpg"] },
};

export default function MadfilmsPage() {
  return (
    <main className="s st">
      <Navbar />
      <Hero label="Brand films · Social ads · 3D & motion · AI content" title="Ideas that" accent="move people." lead="Video, motion and AI-powered content for brands, SaaS, healthcare and global companies."
        cta={["Explore our work", "#films"]} film={FILMS[0]} noteTop="Turn ideas into impact" note="Brand storytelling through video"
        reel={[{ i: "/media/12.jpg" }, { v: "/films/hills.mp4" }, { i: "/films/1210987416.webp" }, { v: "/films/human.mp4" }]} />
      <VideoServices />
      <Films />
      <Edit />
      <Lab />
      <Social />
      <Work />
      <Decks />
      <Process />
      <Strip items={[["Layers", "End-to-end production", "From idea to final cut."], ["Sparkles", "Creative and technology", "Storytelling blended with AI and 3D."], ["Users", "One team", "The same people from brief to delivery."]]} />
      <Enquiry />
      <Footer />
    </main>
  );
}
