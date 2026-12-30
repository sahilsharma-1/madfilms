import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceChooser from "./ServiceChooser";

/* The four services MAD Films leads with. Their content lives in src/data/services.js,
   and each one has its own page at /madfilms/<slug>. */
export function Explain() {
  return (
    <section id="explain" className="st-sec st-explain" data-tone="light" aria-labelledby="st-explain-t">
      <div className="st-wrap">
        <div className="st-explain-top">
          <div><p className="st-eyebrow">What we make</p><h2 id="st-explain-t">Hard ideas, <em>made simple.</em></h2></div>
          <p>SaaS explainers, training videos, corporate films and motion graphics. Pick one to see what you get.</p>
        </div>
        <ServiceChooser />
      </div>
    </section>
  );
}

/* Packages. Starting prices are on /pricing (src/data/pricing.js); each project still gets a fixed quote. */
const PLANS = [
  { t: "One film", tag: "Launches and websites",
    d: "One explainer, corporate film or motion graphics video, usually 60 to 90 seconds.",
    has: ["Script, storyboard and style frames", "Voiceover, music and sound design", "Captions and cutdowns for social"] },
  { t: "Training series", tag: "Learning and onboarding",
    d: "A set of short training modules with one look, one voice and one structure.",
    has: ["Built around your learning goals", "Modules of 2 to 5 minutes, captioned", "Interactive and language versions on request"] },
  { t: "Video partner", tag: "Teams that ship every month",
    d: "A monthly plan for product updates, feature launches, social cuts and internal comms.",
    has: ["One team and one queue", "Planned each month with you", "Your brand kept consistent"] },
];

export function Plans() {
  return (
    <section id="plans" className="st-sec st-plans" data-tone="light" aria-labelledby="st-plans-t">
      <div className="st-wrap">
        <div className="st-explain-top">
          <div><p className="st-eyebrow">Packages</p><h2 id="st-plans-t">Pick a starting <em>point.</em></h2></div>
          <p>Every project gets a fixed quote before work starts. The price depends on length, style and how many versions you need.</p>
        </div>
        <ul className="st-plan-grid">
          {PLANS.map((p) => (
            <li key={p.t} className="st-plan">
              <p className="st-for">{p.tag}</p>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <ul>{p.has.map((h) => <li key={h}>{h}</li>)}</ul>
              <a href="#contact" className="st-go">Get a quote <i><ArrowRight size={16} /></i></a>
            </li>
          ))}
        </ul>
        <p className="st-more-prices"><Link href="/pricing">See starting prices for single videos and monthly plans</Link></p>
      </div>
    </section>
  );
}
