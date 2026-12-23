"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Progress of t through the window a..b, eased. */
const seg = (t, a, b) => { const x = clamp((t - a) / (b - a)); return 1 - Math.pow(1 - x, 3); };

/* 1. FILM & EDIT: one clip, two states. The raw look is an overlay, so both stay perfectly in sync. */
const CAPTIONS = ["Flat footage goes in.", "Then colour, pace, captions.", "A finished film comes out."];
export function Edit() {
  const box = useRef(null);
  const vid = useRef(null);
  const live = useInView(box, { margin: "-15% 0px" });
  const still = useReducedMotion();
  const [final, setFinal] = useState(false);
  const [time, setTime] = useState(0);
  const shown = useRef(false);
  useEffect(() => {
    const v = vid.current;
    if (!live) { v.pause(); return; }
    if (!still) v.play().catch(() => {});
    if (shown.current) return;
    const t = setTimeout(() => { shown.current = true; setFinal(true); }, 1400);
    return () => clearTimeout(t);
  }, [live, still]);
  const pick = (v) => { shown.current = true; setFinal(v); };
  return (
    <section id="edit" className="s-sec st-edit" aria-labelledby="st-edit-t">
      <div className="s-wrap st-edit-top">
        <div><p className="s-eyebrow">Film and edit</p><h2 id="st-edit-t">The edit is where it <em>becomes a film.</em></h2></div>
        <div>
          <p>Brand films, event cuts, adverts and explainers. We shape the story, the colour and the pace. Switch it while it plays.</p>
          <div className="st-switch" role="group" aria-label="Compare footage">
            <button type="button" aria-pressed={!final} onClick={() => pick(false)}>Raw footage</button>
            <button type="button" aria-pressed={final} onClick={() => pick(true)}>Finished edit</button>
          </div>
        </div>
      </div>
      <div className={`st-screen ${final ? "is-final" : ""}`} ref={box}>
        <video ref={vid} src="/films/interview.mp4" poster="/films/interview.webp" muted loop playsInline preload="metadata" onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} aria-label="Two people in conversation, shown raw and finished" />
        <div className="st-raw" aria-hidden><span>REC</span><span>A001 C003</span></div>
        <div className="st-final" aria-hidden><p key={Math.floor(time / 2)}>{CAPTIONS[Math.floor(time / 2) % 3]}</p></div>
      </div>
      <p className="s-wrap st-small">Demonstration on stock footage.</p>
    </section>
  );
}

/* 2. MOTION: the logo build is a pure function of t, so it can be scrubbed in either direction. */
const KEYS = [0, 0.22, 0.45, 0.62, 0.8, 1];
function Motion() {
  const box = useRef(null);
  const live = useInView(box, { margin: "-20% 0px" });
  const still = useReducedMotion();
  const [t, setT] = useState(0);
  const [mine, setMine] = useState(false);
  const taken = useRef(false); // stops a queued autoplay frame from overwriting the first scrub
  const take = (v) => { taken.current = true; setMine(true); setT(v); };
  const T = still && !mine ? 1 : t;
  useEffect(() => {
    if (!live || mine || still) return;
    let raf, t0;
    const f = (n) => { if (taken.current) return; t0 ??= n; const x = ((n - t0) / 4200) % 1.35; setT(Math.min(1, x)); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [live, mine, still]);
  const scrub = (e) => { const r = e.currentTarget.getBoundingClientRect(); take(clamp((e.clientX - r.left) / r.width)); };
  const drop = (d) => seg(T, d, d + 0.22);
  const draw = (d) => 1 - seg(T, d, d + 0.3);
  const out = 1 - seg(T, 0.5, 0.66);
  const word = seg(T, 0.72, 0.95);
  return (
    <article className="st-panel st-motion" aria-labelledby="st-motion-t">
      <div className="st-motion-top">
        <div><p className="s-eyebrow">Motion</p><h3 id="st-motion-t">Motion gives a brand <em>a pulse.</em></h3></div>
        <p>Logo animation, titles, explainers and interface motion. Move across the stage to scrub ours.</p>
      </div>
      <div className="st-stage" ref={box} onPointerMove={scrub} onPointerDown={scrub}>
        <svg viewBox="-25 0 640 300" role="img" aria-label="The MAD logo being built from three shapes">
          <g opacity={out}>
            <rect x="60" y={-90 + 130 * drop(0)} width="120" height="120" fill="#7f8cff" transform={`rotate(${90 * (1 - drop(0))} 120 100)`} />
            <path d="M320 40 L390 160 H250 Z" fill="#4f7bff" transform={`translate(0 ${-220 * (1 - drop(0.07))}) rotate(${-120 * (1 - drop(0.07))} 320 110)`} />
            <circle cx="520" cy={-90 + 190 * drop(0.14)} r="62" fill="#ff7a3c" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="30" strokeLinejoin="miter" strokeMiterlimit="6">
            <path pathLength="1" d="M66 176 V50 L122 128 L178 50 V176" strokeDasharray="1.001" strokeDashoffset={draw(0.34)} opacity={T > 0.34 ? 1 : 0} />
            <path pathLength="1" d="M240 176 L320 48 L400 176" strokeDasharray="1.001" strokeDashoffset={draw(0.42)} opacity={T > 0.42 ? 1 : 0} />
            <path pathLength="1" d="M445 161 H487 A48 48 0 0 0 487 65 H430" strokeDasharray="1.001" strokeDashoffset={draw(0.5)} opacity={T > 0.5 ? 1 : 0} />
          </g>
          <g className="st-films" fill="#fff">{[..."FILMS"].map((c, k) => <text key={k} x={295 + (k - 2) * (18 + 62 * word)} y={250 + 24 * (1 - word)} opacity={word} textAnchor="middle">{c}</text>)}</g>
        </svg>
      </div>
      <div className="st-keys">
        <div className="st-keys-lane" aria-hidden>{KEYS.map((k) => <i key={k} data-on={T >= k - 0.01 ? 1 : 0} style={{ left: `${k * 100}%` }} />)}</div>
        <input type="range" min="0" max="1" step="0.01" value={T} onChange={(e) => take(+e.target.value)} aria-label="Scrub the logo animation" />
      </div>
    </article>
  );
}

/* 3. 3D & AI: dragging sideways moves through the render, which turns the head. */
function Space() {
  const box = useRef(null);
  const vid = useRef(null);
  const live = useInView(box, { margin: "-15% 0px" });
  const still = useReducedMotion();
  const drag = useRef(null);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const v = vid.current;
    if (live && !held && !still) v.play().catch(() => {}); else v.pause();
  }, [live, held, still]);
  const seek = (s) => { const v = vid.current; if (v.duration) v.currentTime = ((s % v.duration) + v.duration) % v.duration; };
  return (
    <article className="st-panel st-space" aria-labelledby="st-space-t">
      <div className="st-space-view" ref={box} role="slider" tabIndex={0} aria-label="Turn the 3D figure" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} aria-valuetext="Use left and right arrow keys to turn"
        onKeyDown={(e) => { const d = { ArrowLeft: -0.4, ArrowRight: 0.4 }[e.key]; if (d) { e.preventDefault(); setHeld(true); seek(vid.current.currentTime + d); } }}
        onBlur={() => setHeld(false)}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, t: vid.current.currentTime }; setHeld(true); }}
        onPointerMove={(e) => { const d = drag.current; if (d) seek(d.t + ((e.clientX - d.x) / e.currentTarget.clientWidth) * 8); }}
        onPointerUp={() => { drag.current = null; setHeld(false); }} onPointerCancel={() => { drag.current = null; setHeld(false); }}>
        <video ref={vid} src="/films/human.mp4" poster="/films/human.webp" muted loop playsInline preload="metadata" aria-hidden />
      </div>
      <div className="st-space-copy">
        <div><p className="s-eyebrow">3D and AI</p><h3 id="st-space-t">Things no camera <em>can reach.</em></h3></div>
        <p>Product visuals, 3D worlds and AI-assisted film for ideas that would be too slow, too costly or impossible to shoot.</p>
        <p className="st-hint">Drag to turn</p>
      </div>
    </article>
  );
}

export function Lab() {
  return (
    <section className="s-sec" aria-label="Motion and 3D"><div className="s-wrap st-lab"><Motion /><Space /></div></section>
  );
}

/* 4. SOCIAL: published Shorts, played in place. */
const SHORTS = [
  { id: "5vV5RcTTyDU", t: "Africa Youth Day", tall: true },
  { id: "a-uD0fN_ErU", t: "Behind the Brew", tall: true },
  { id: "qQuqxikwp6s", t: "Thailand launches", tall: true },
  { id: "kkFpHUpqSWc", t: "NESTLEVEL: Binu Jacob" },
  { id: "aaPOUV8Vjw4", t: "Marketing team, Thailand" },
  { id: "vBK5k76EYT4", t: "NestGen is back" },
  { id: "zpWo2-klVZk", t: "Meet Thalia Amrita" },
  { id: "HkNF3tRG7v0", t: "NestGen: AI Edition" },
];
export function Social() {
  const [on, setOn] = useState(null);
  const row = useRef(null);
  const by = (d) => row.current.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <section id="social" className="s-sec st-social" aria-labelledby="st-social-t">
      <div className="s-wrap st-social-top">
        <div><p className="s-eyebrow">Social and UGC</p><h2 id="st-social-t">Made to stop <em>the thumb.</em></h2></div>
        <div><p>Vertical video, UGC and campaign cutdowns that earn the first second. These Shorts are live on the Nestlé Careers channel.</p>
          <div className="st-arrows"><button type="button" onClick={() => by(-1)} aria-label="Previous shorts"><ArrowLeft size={20} /></button><button type="button" onClick={() => by(1)} aria-label="More shorts"><ArrowRight size={20} /></button></div></div>
      </div>
      <ul className="st-shorts" ref={row}>
        {SHORTS.map((s) => (
          <li key={s.id}>
            {on === s.id
              ? <iframe src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1`} title={s.t} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
              : <button type="button" onClick={() => setOn(s.id)} aria-label={`Play ${s.t}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${s.id}/${s.tall ? "oardefault" : "hqdefault"}.jpg`} alt="" loading="lazy" />
                <span><Play size={14} fill="currentColor" />{s.t}</span></button>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 5. DECKS: a fan you can flip through by click, swipe or arrow keys. */
const SLIDES = [
  { src: "/films/toolkit.webp", t: "Recruiter Toolkit, Nestlé" },
  { src: "/films/spatial.webp", t: "Spatial interface concept" },
  { src: "/films/podcast.webp", t: "NESTLEVEL Podcast, Nestlé" },
  { src: "/films/saas.webp", t: "SaaS promo frame" },
  { src: "/films/insights.webp", t: "Talent Attraction Insights, Nestlé" },
  { src: "/films/shapes.webp", t: "Motion style frame" },
];
export function Decks() {
  const [n, setN] = useState(0);
  const x0 = useRef(null);
  const L = SLIDES.length;
  const step = (d) => setN((v) => (v + d + L) % L);
  return (
    <section id="decks" className="s-sec st-decks" aria-labelledby="st-decks-t">
      <div className="s-wrap st-decks-grid">
        <div className="st-decks-copy">
          <div><p className="s-eyebrow">Decks and design</p><h2 id="st-decks-t">Slides people <em>actually follow.</em></h2></div>
          <p>Presentations, toolkits and campaign design with one clear idea on every page.</p>
          <div className="st-arrows"><button type="button" onClick={() => step(-1)} aria-label="Previous slide"><ArrowLeft size={20} /></button><button type="button" onClick={() => step(1)} aria-label="Next slide"><ArrowRight size={20} /></button></div>
          <p className="st-decks-now" aria-live="polite">{SLIDES[n].t}</p>
        </div>
        <div className="st-fan" role="group" aria-label="Slides" tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          onPointerDown={(e) => { x0.current = e.clientX; }}
          onPointerUp={(e) => { const d = e.clientX - (x0.current ?? e.clientX); x0.current = null; step(d > 30 ? -1 : 1); }}>
          {SLIDES.map((s, k) => {
            const o = (k - n + L) % L;
            const gone = o === L - 1;
            return (
              <figure key={s.src} style={{ zIndex: gone ? L + 1 : L - o, opacity: gone ? 0 : 1, transform: gone ? "translate(-70%, 12%) rotate(-24deg)" : `translate(${o * 5}%, ${o * -3.5}%) rotate(${o * 4.5}deg)` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={o === 0 ? s.t : ""} loading="lazy" draggable={false} />
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
