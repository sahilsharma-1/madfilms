import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Hero from "@/components/Site/Hero";
import { Cards, Cta, Faq, Rows, Steps, Tools } from "@/components/Site/ui";
import { AUTOMATE as D } from "@/data/services";

export const metadata = {
  title: "Automation",
  description: "AI agents, voice agents and n8n workflows that take repetitive work off your team.",
  alternates: { canonical: "/studio/automate" },
};

export default function AutomatePage() {
  return (
    <main className="s">
      <Navbar />
      <Hero label="AI agents · Workflows · Outreach" title="Less busywork." accent="More business." lead="MAD Automate builds the workflows and agents that run your routine work, so your team can do what needs a human."
        cta={["Automate my work", "#contact"]} noteTop="MAD Automate" note="You own every workflow we build" reel={[{ i: "/media/17.jpg" }, { i: "/media/9.jpg" }, { i: "/media/5.jpg" }]} />
      <Cards label="What we automate" title="Six systems that save your team hours." items={D.services} />
      <Rows id="fits" label="Where it fits" title="Built for how your business runs." lead="The tools are similar across industries. What changes is which workflow matters most to you." items={D.fits} />
      <Steps title="Four steps. No black box." items={D.steps} />
      <Tools items={D.tools} />
      <Faq title="Before you hand us the keys." items={D.faqs} />
      <Cta title="Stop doing the job your software should do." lead="Tell us which task eats your week. We will reply with how we would automate it." subject="Automate my workflow" />
      <Footer />
    </main>
  );
}
