import Navbar from "../../../components/MAD COMPANY/Navbar";
import Hero from "../../../components/Reality/Hero";
import CapabilitiesStrip from "../../../components/Reality/CapabilitiesStrip";
import Services from "../../../components/Reality/Services";
import Showcase from "../../../components/Reality/Showcase";
import Process from "../../../components/Reality/Process";
import TechStack from "../../../components/Reality/TechStack";
import CTA from "../../../components/Reality/CTA";
import Footer from "@/components/home/Footer";
import Reels from "../../../components/Madfilms/Reels.jsx";

export const metadata = {
  title: "MAD Reality",
  description: "WebAR, 360 tours, 3D configurators and VR experiences from MAD Company.",
  alternates: { canonical: "/studio/reality" },
};

export default function RealityPage() {
  return (
    <main className="bg-[#060608] font-body">
      <Navbar />
      <Hero />
      <CapabilitiesStrip />
      <Reels />
      <Services />
      <Showcase />
      <Process />
      <TechStack />
      <CTA />
      <Footer />
    </main >
  );
}
