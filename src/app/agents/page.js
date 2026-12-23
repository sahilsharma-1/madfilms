import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import Hero from "@/components/Site/Hero";
import AgentWorkforce from "@/components/agents/AgentWorkforce";
import { Cta, Steps } from "@/components/Site/ui";
import "@/components/home3/home3.css";

export const metadata = {
  title: "AI Agents",
  description: "Purpose-built AI agents for sales, support, HR, finance and operations, shaped around your business and approved by your team.",
  alternates: { canonical: "/agents" },
};

export default function AgentsPage() {
  return (
    <main className="s m3-root">
      <Navbar />
      <Hero label="AI agents for 14 kinds of business" title="AI that gets" accent="work done." lead="Pick your industry, see the work an agent can take on, and keep your people in charge of the decisions."
        cta={["Find your agent", "#workers"]} noteTop="Example" note="Missed call. Reply sent. Booking made." reel={[{ i: "/images/agents/agent-07-ai-receptionist.jpg" }, { i: "/images/agents/agent-08-whatsapp-concierge.jpg" }, { i: "/images/agents/agent-19-reporting-insights.jpg" }]} />
      <AgentWorkforce />
      <Steps label="How it works" title="People stay in control." items={[["You ask", "Give the agent a job in plain language."], ["It understands", "It reads your rules, data and tools."], ["It works", "It does the routine part and flags anything unusual."], ["You decide", "A person approves, edits or sends it back."]]} />
      <Cta title="Have a job that takes too much time?" lead="Tell us what your team does manually. We will show you how it could be automated." subject="Build my agent" />
      <Footer />
    </main>
  );
}
