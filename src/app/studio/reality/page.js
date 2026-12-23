import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Hero from "@/components/Site/Hero";
import { Cards, Cta, Rows, Steps, Tools } from "@/components/Site/ui";
import { REALITY as D } from "@/data/services";

export const metadata = {
  title: "AR, VR & 3D",
  description: "WebAR, 360 tours, 3D configurators and VR experiences from MAD Company.",
  alternates: { canonical: "/studio/reality" },
};

export default function RealityPage() {
  return (
    <main className="s">
      <Navbar />
      <Hero label="WebAR · Virtual tours · VR · 3D" title="Experiences you can" accent="step into." lead="MAD Reality turns our film team's 3D and motion skills into AR and VR that people can walk through, hold and try on."
        cta={["Start an AR/VR project", "#contact"]} noteTop="MAD Reality" note="Opens in a browser. No app needed." reel={[{ v: "/films/xr.mp4" }]} />
      <Cards label="What we build" title="Immersive work, made practical." items={D.services} />
      <Rows id="fits" label="Where it fits" title="What we can build for you." lead="MAD Reality is a new studio and its portfolio is still growing. These are the experiences each category opens up." items={D.fits} />
      <Steps title="From concept to headset." items={D.steps} />
      <Tools items={D.tools} />
      <Cta title="Put your brand in AR or VR." lead="Tell us the product, place or moment. We will suggest the simplest way to bring it to life." subject="Start an AR/VR project" />
      <Footer />
    </main>
  );
}
