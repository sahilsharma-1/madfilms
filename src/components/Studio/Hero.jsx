"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { BOOKING_URL, BOOKING_LABEL } from "@/data/contact";

const FOCUS = [
  ["explain", "Explain", "& Train", "/films/750621517.webp"],
  ["edit", "Film", "& Edit", "/media/13.jpg"],
  ["motion", "Motion", "& Titles", "/films/1210987416.webp"],
  ["space", "3D", "& AI", "/films/human.webp"],
  ["social", "Social", "& UGC", "/media/11.jpg"],
  ["decks", "Decks", "& Design", "/media/6.jpg"],
];

// A 12 second silent loop. Phones get `sm`; `poster` shows first, and stays for people who ask for less motion.
// With more than one entry (videos, or stills as { i, t }) the frame cuts between them.
// The people in it are from stock photos and clips: never call them our team or clients.
const REEL = [
  { v: "/films/saas-loop.mp4", sm: "/films/saas-loop-small.mp4", poster: "/films/saas-loop.webp", t: "SaaS video sample" },
];
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

export default function Hero() {
  const still = useReducedMotion();
  const [w, setW] = useState(46);
  const [held, setHeld] = useState(false);
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  const wrap = useRef(null);
  const drag = useRef(null);
  const vids = useRef([]);
  const run = !paused && !still;

  useEffect(() => {
    if (!run || REEL.length < 2) return;
    const t = setInterval(() => setN((v) => (v + 1) % REEL.length), 2100);
    return () => clearInterval(t);
  }, [run]);
  useEffect(() => {
    vids.current.forEach((v, k) => { if (!v) return; if (k === n && run) v.play().catch(() => {}); else v.pause(); });
  }, [n, run]);

  // Each corner grows the frame when pulled outwards. The frame is floated, so the headline re-wraps around it.
  const down = (e) => {
    const { sx, sy } = e.currentTarget.dataset;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, w, sx: +sx, sy: +sy };
    setHeld(true);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.x) * d.sx;
    const dy = (e.clientY - d.y) * d.sy * (16 / 9);
    const px = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    setW(clamp(d.w + (px / wrap.current.clientWidth) * 100, 26, 100));
  };
  const up = () => { drag.current = null; setHeld(false); };
  const key = (e) => {
    const s = { ArrowLeft: 4, ArrowUp: 4, ArrowRight: -4, ArrowDown: -4 }[e.key];
    if (s) { e.preventDefault(); setW((v) => clamp(v + s, 26, 100)); }
  };

  return (
    <section className="st-hero" data-tone="dark" aria-labelledby="st-h1">
      <div className="st-wrap st-hero-flow" ref={wrap}>
        <div className={`st-canvas ${held ? "is-held" : ""}`} style={{ width: `${w}%` }}>
          <div className="st-reel">
            {REEL.map((r, k) => r.v
              ? <video key={r.v} ref={(el) => { vids.current[k] = el; }} poster={r.poster} muted loop playsInline preload="metadata" data-on={k === n ? 1 : 0} aria-hidden>
                  {r.sm && <source src={r.sm} type="video/mp4" media="(max-width: 699px)" />}
                  <source src={r.v} type="video/mp4" />
                </video>
              /* eslint-disable-next-line @next/next/no-img-element */
              : <img key={r.i} src={r.i} alt="" data-on={k === n ? 1 : 0} fetchPriority={k === 0 ? "high" : "low"} />)}
            <span className="st-reel-tag">{REEL[n].t}</span>
            {!still && <button type="button" className="st-reel-btn" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play reel" : "Pause reel"}>{paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}</button>}
          </div>
          {[["tl", -1, -1], ["tr", 1, -1], ["br", 1, 1]].map(([c, sx, sy]) => <i key={c} className={`st-h st-h-${c}`} data-sx={sx} data-sy={sy} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />)}
          <button type="button" className="st-h st-h-bl" role="slider" aria-label="Resize the reel" aria-valuemin={26} aria-valuemax={100} aria-valuenow={Math.round(w)} onKeyDown={key} data-sx={-1} data-sy={1} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}><b>Drag me</b></button>
        </div>
        <p className="st-eyebrow">Explainers / Training / Motion / 3D / Social</p>
        <h1 id="st-h1">We make ideas <em>move.</em></h1>
        <p className="st-hero-lead">MAD Films is the video studio inside MAD Company. We make SaaS explainer videos, corporate training videos, corporate and industrial films and motion graphics, with one team for film, motion, 3D, social and design.</p>
        <div className="st-hero-ctas">
          <a href="#contact" className="st-go">Start a project <i><ArrowRight size={16} /></i></a>
          {BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="st-book">{BOOKING_LABEL}</a>}
        </div>
      </div>
      <ul className="st-wrap st-focus">
        {FOCUS.map(([id, a, b, src]) => (
          <li key={id}><a href={`#${id}`}><h2>{a}<br />{b}</h2><Image src={src} alt="" fill sizes="(max-width: 900px) 50vw, 20vw" /></a></li>
        ))}
      </ul>
    </section>
  );
}
