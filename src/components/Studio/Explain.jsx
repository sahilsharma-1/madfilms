import { ArrowRight, ArrowUpRight } from "lucide-react";
import { mailto } from "@/data/contact";

/* The services MAD Films leads with, listed by who is buying.
   Samples are real films from src/data/films.js. Leave `samples` empty until a matching film exists. */
const KINDS = [
  {
    id: "saas", t: "SaaS explainers", for: "Product demos and launches",
    d: "Show what your product does and why it matters in 60 to 90 seconds. For your homepage, sales calls, launches and onboarding emails.",
    gets: ["Script and storyboard", "Voiceover and music", "Interface animation", "16:9, square and vertical cuts"],
    samples: [["750621517", "Console, isometric explainer"], ["1210863131", "Talent Attraction Dashboard, product teaser"]],
  },
  {
    id: "training", t: "Training videos", for: "Onboarding and HR",
    d: "Onboarding, compliance, product and process training as short modules people actually finish. Built around what learners must be able to do afterwards.",
    gets: ["Learning goals first", "Chapters of 2 to 5 minutes", "Captions on every video", "Files ready for your LMS"],
    samples: [],
  },
  {
    id: "factory", t: "Factory and industrial films", for: "Safety, process and plant tours",
    d: "Safety inductions, standard operating procedures and line walkthroughs your floor teams can follow, plus plant tours for clients, auditors and new hires.",
    gets: ["Safety and SOP videos", "Process and machine walkthroughs", "Plant tours", "Filmed on site, animated or both"],
    samples: [],
  },
  {
    id: "data", t: "Infographic videos", for: "Reports and data",
    d: "Reports, results and processes turned into motion that people remember. For town halls, investor updates, annual reviews and sales decks.",
    gets: ["Charts and diagrams in motion", "Your brand colours and type", "Short cuts for social", "Easy to update next quarter"],
    samples: [],
  },
];

export function Explain() {
  return (
    <section id="explain" className="st-sec st-explain" data-tone="light" aria-labelledby="st-explain-t">
      <div className="st-wrap">
        <div className="st-explain-top">
          <div><p className="st-eyebrow">What we make</p><h2 id="st-explain-t">Hard ideas, <em>made simple.</em></h2></div>
          <p>Pick by who the video is for. Short films that explain a product, a process, a safety rule or a set of numbers.</p>
        </div>
        <ol className="st-kinds">
          {KINDS.map((k, i) => (
            <li key={k.id}>
              <div><span className="st-num">{String(i + 1).padStart(2, "0")}</span><h3>{k.t}</h3><p className="st-for">{k.for}</p></div>
              <p>{k.d}</p>
              <div>
                <ul className="st-gets" aria-label={`What you get with ${k.t}`}>{k.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                {k.samples.length > 0
                  ? <p className="st-watch">{k.samples.map(([id, name]) => <a key={id} href={`https://vimeo.com/${id}`} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight size={15} /></a>)}</p>
                  : <p className="st-watch"><a href={mailto(`Samples: ${k.t}`)}>Ask for samples <ArrowRight size={15} /></a></p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Packages. No prices on purpose: each project gets a fixed quote. */
const PLANS = [
  { t: "One film", tag: "Launches and websites",
    d: "One explainer, product film or infographic video, usually 60 to 90 seconds.",
    has: ["Script, storyboard and style frames", "Voiceover, music and sound design", "Captions and cutdowns for social"] },
  { t: "Training series", tag: "Learning and onboarding",
    d: "A set of short training modules with one look, one voice and one structure.",
    has: ["Built around your learning goals", "Modules of 2 to 5 minutes, captioned", "Language versions on request"] },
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
      </div>
    </section>
  );
}
