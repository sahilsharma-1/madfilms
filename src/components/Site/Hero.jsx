"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import FilmDialog from "./FilmDialog";

/** Shared page opening: copy on the left, a tilted glass screen on the right that leans towards the pointer.
 *  `reel` is a list of { i: image } or { v: video } entries. `film` adds a play button that opens a Vimeo film. */
export default function Hero({ label, title, accent, lead, cta, film, filmLabel = "Watch a film", reel, noteTop, note }) {
  const still = useReducedMotion();
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(null);
  const screen = useRef(null);
  const vids = useRef([]);
  const run = !paused && !still;
  useEffect(() => {
    if (!run || reel.length < 2) return;
    const t = setInterval(() => setN((v) => (v + 1) % reel.length), 3000);
    return () => clearInterval(t);
  }, [run, reel.length]);
  useEffect(() => { vids.current.forEach((v, k) => { if (!v) return; if (k === n && run) v.play().catch(() => {}); else v.pause(); }); }, [n, run]);
  const lean = (e) => {
    if (still || e.pointerType === "touch") return;
    const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
    screen.current.style.setProperty("--rx", `${-y * 7}deg`);
    screen.current.style.setProperty("--ry", `${x * 9}deg`);
  };
  const moving = reel.length > 1 || reel.some((r) => r.v);
  return (
    <section className="s-hero" aria-labelledby="hero-t" onPointerMove={lean}>
      <div className="s-wrap s-hero-grid">
        <div className="s-hero-copy">
          <p className="s-hero-label">{label}</p>
          <h1 id="hero-t">{title} <em>{accent}</em></h1>
          <p className="s-hero-lead">{lead}</p>
          <div className="s-actions">
            <a href={cta[1]} className="s-btn s-btn-orange">{cta[0]} <ArrowRight size={17} aria-hidden /></a>
            {film && <button type="button" className="s-play" onClick={() => setOpen(film)}><i><Play size={16} fill="currentColor" aria-hidden /></i>{filmLabel}</button>}
          </div>
        </div>
        <div className="s-stage"><div className="s-screen" ref={screen}>
          <span className="s-pane s-pane-a" aria-hidden /><span className="s-pane s-pane-b" aria-hidden />
          <div className="s-reel">
            {reel.map((r, k) => r.v
              ? <video key={r.v} ref={(el) => { vids.current[k] = el; }} src={r.v} poster={r.v.replace(".mp4", ".webp")} muted loop playsInline preload={k === 0 ? "auto" : "metadata"} data-on={k === n ? 1 : 0} aria-hidden />
              : <Image key={r.i} src={r.i} alt="" fill sizes="(max-width: 900px) 95vw, 55vw" preload={k === 0} data-on={k === n ? 1 : 0} style={r.pos ? { objectPosition: r.pos } : undefined} />)}
            {noteTop && <p className="s-reel-top">{noteTop}</p>}
            {film && <button type="button" className="s-reel-play" onClick={() => setOpen(film)} aria-label={`Play ${film.title}`}><Play size={24} fill="currentColor" /></button>}
            {moving && !still && <button type="button" className="s-reel-pause" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play background" : "Pause background"}>{paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}</button>}
          </div>
          {note && <p className="s-glass">{note}</p>}
        </div></div>
      </div>
      <FilmDialog film={open} onClose={() => setOpen(null)} />
    </section>
  );
}
