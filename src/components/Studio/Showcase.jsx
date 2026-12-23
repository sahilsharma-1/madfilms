"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { FILMS, player, poster } from "@/data/films";

/* Index of real films. Pointing at a title swaps the large frame; clicking plays it. */
export function Films() {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(null);
  const dlg = useRef(null);
  useEffect(() => { if (open) dlg.current?.showModal(); }, [open]);
  const f = FILMS[n];
  return (
    <section id="films" className="st-sec st-index" data-tone="light" aria-labelledby="st-films-t">
      <div className="st-wrap">
        <div><p className="st-eyebrow">Selected films</p><h2 id="st-films-t">Frames <em>that move.</em></h2></div>
        <div className="st-index-grid">
          <ol>
            {FILMS.map((x, k) => (
              <li key={x.id} data-on={k === n ? 1 : 0}>
                <button type="button" onMouseEnter={() => setN(k)} onFocus={() => setN(k)} onClick={() => setOpen(x)} aria-label={`Play ${x.title}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={poster(x.id)} alt="" loading="lazy" />
                  <b>{x.title}</b><span>{x.kind}</span><time>{x.len}</time>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="st-frame" tabIndex={-1} aria-hidden onClick={() => setOpen(f)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {FILMS.map((x, k) => <img key={x.id} src={poster(x.id)} alt="" loading="lazy" data-on={k === n ? 1 : 0} />)}
            <i><Play size={26} fill="currentColor" /></i>
          </button>
        </div>
      </div>
      <dialog ref={dlg} className="st-dialog" aria-label={open?.title} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) dlg.current.close(); }}>
        {open && <div><iframe src={player(open.id)} title={open.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /><button type="button" onClick={() => dlg.current.close()} aria-label="Close film"><X size={22} /></button></div>}
      </dialog>
    </section>
  );
}

/* Copy and figures carried over from the previous version of this page. */
const WORK = [
  { t: "Recruiter Toolkit", img: "/films/toolkit.webp",
    need: "Recruiters across markets needed job ads that attract, inspire and influence talent.",
    did: "A playbook, an editorial charter and a library of customisable Canva templates.",
    got: "Live across Zone AOA and used directly by nominated recruiters." },
  { t: "NESTLEVEL Digital Podcast", img: "/films/podcast.webp", href: "https://nestlevel.vfairs.com/",
    need: "Leadership conversations on digital transformation and AI had to reach people beyond the room.",
    did: "Narrative structure, production and coordination with stakeholders around the world.",
    got: "35K+ listens and 4.2M+ organic impressions in its first year." },
  { t: "Talent Attraction Insights", img: "/films/insights.webp",
    need: "Talent data was spread across digital tools and social listening.",
    did: "One dashboard covering talent attraction, campaigns, reputation and employee advocacy.",
    got: "562 active users onboarded. In pilot across MENA, Oceania, the Philippines and MYSG." },
];
export function Work() {
  return (
    <section id="work" className="st-sec st-work" data-tone="light" aria-labelledby="st-work-t">
      <div className="st-wrap">
        <div><p className="st-eyebrow">Case studies</p><h2 id="st-work-t">Creative work <em>at global scale.</em></h2></div>
        {WORK.map((w) => (
          <article key={w.t}>
            <div className="st-work-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.img} alt={`Pages from ${w.t}`} loading="lazy" />
            </div>
            <div className="st-work-copy">
              <h3>{w.t}</h3>
              <dl><div><dt>The problem</dt><dd>{w.need}</dd></div><div><dt>What we did</dt><dd>{w.did}</dd></div><div><dt>The result</dt><dd>{w.got}</dd></div></dl>
              {w.href && <a href={w.href} target="_blank" rel="noopener noreferrer">Visit the podcast <ArrowUpRight size={16} /></a>}
            </div>
          </article>
        ))}
        <p className="st-small">Work done for Nestlé by a member of the MAD team as Multimedia Specialist. It does not imply a current engagement or endorsement.</p>
      </div>
    </section>
  );
}

const STEPS = [["Brief", "You tell us the idea, the audience and the date."], ["Concept", "We come back with a direction you can react to."], ["Create", "We shoot, design, animate and edit."], ["Revise", "You leave notes on the cut. We tighten it."], ["Deliver", "Final files in every format you need."]];
export function Process() {
  return (
    <section id="process" className="st-sec st-process" data-tone="dark" aria-labelledby="st-process-t">
      <div className="st-wrap">
        <div><p className="st-eyebrow">How we work</p><h2 id="st-process-t">From brief <em>to final cut.</em></h2></div>
        <ol>{STEPS.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</ol>
      </div>
    </section>
  );
}
