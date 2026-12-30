"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

// One clip per section, in page order. `id` must match the section id on the page.
export const TRACKS = [
  { id: "social", name: "Social & UGC", color: "#a8325e", ink: "#fff" },
  { id: "reels", name: "Our reels", color: "#ff8ad8", ink: "#111216" },
  { id: "explain", name: "Explain & train", color: "#d9c6ff", ink: "#111216" },
  { id: "edit", name: "Film & edit", color: "#8f3dff", ink: "#fff" },
  { id: "motion", name: "Motion", color: "#3d63d8", ink: "#fff" },
  { id: "space", name: "3D & AI", color: "#e4e2dc", ink: "#111216" },
  { id: "decks", name: "Decks", color: "#c79a45", ink: "#111216" },
];
const MARKS = [["films", "Films"], ["work", "Work"], ["process", "Process"], ["plans", "Packages"], ["contact", "Contact"]];
const pad = (n) => String(n).padStart(2, "0");
const go = (id) => document.getElementById(id)?.scrollIntoView();

export default function Timeline() {
  const [clips, setClips] = useState({});
  const [now, setNow] = useState(null);
  const [open, setOpen] = useState(false);
  const lanes = useRef(null);
  const head = useRef(null);
  const slim = useRef(null);
  const code = useRef(null);

  useEffect(() => {
    let raf = 0;
    let map = {};
    const max = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const paint = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / max()));
      if (lanes.current && head.current) head.current.style.transform = `translateX(${p * lanes.current.clientWidth}px)`;
      if (slim.current) slim.current.style.transform = `scaleX(${p})`;
      // The page reads as a one-minute cut at 24 frames a second.
      const f = Math.round(p * 60 * 24);
      if (code.current) code.current.textContent = `00:${pad(Math.floor(f / 1440))}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
      setNow(TRACKS.find((t) => map[t.id] && p >= map[t.id].a && p < map[t.id].b)?.id ?? null);
    };
    const measure = () => {
      const next = {};
      for (const id of [...TRACKS.map((t) => t.id), ...MARKS.map((m) => m[0])]) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const mid = window.innerHeight / 2;
        next[id] = { a: Math.max(0, (top - mid) / max()), b: Math.min(1, (top + el.offsetHeight - mid) / max()) };
      }
      map = next;
      setClips(next);
      paint();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // Dragging anywhere on the ruler scrubs the page.
  const scrub = (e) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = lanes.current.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    window.scrollTo({ top: p * (document.documentElement.scrollHeight - window.innerHeight), behavior: "instant" });
  };
  const current = TRACKS.find((t) => t.id === now);

  return (
    <>
      <nav className="st-tl" aria-label="Services timeline">
        <div className="st-tl-names" aria-hidden><span ref={code} className="st-tl-code">00:00:00:00</span><span data-on={current ? 1 : 0}>{current?.name || "MAD Films"}</span></div>
        <div className="st-tl-lanes" ref={lanes}>
          <div className="st-tl-ruler" onPointerDown={scrub} onPointerMove={scrub}>
            {MARKS.map(([id, name]) => clips[id] && <button key={id} type="button" onClick={() => go(id)} onPointerDown={(e) => e.stopPropagation()} style={{ left: `${clips[id].a * 100}%` }}>{name}</button>)}
          </div>
          {/* Sections never overlap, so every clip shares one lane and the bar stays slim. */}
          <div className="st-tl-lane">
          {TRACKS.map((t) => (
            <span key={t.id}>
              {clips[t.id] && <button type="button" onClick={() => go(t.id)} aria-label={`Go to ${t.name}`} aria-current={now === t.id ? "true" : undefined} className="st-tl-clip" style={{ left: `${clips[t.id].a * 100}%`, width: `${(clips[t.id].b - clips[t.id].a) * 100}%`, background: t.color, color: t.ink }}>{t.name}</button>}
            </span>
          ))}
          </div>
          <i ref={head} className="st-tl-head" aria-hidden />
        </div>
      </nav>

      <nav className="st-slim" aria-label="Services">
        <div className="st-slim-bar" aria-hidden><i ref={slim} /></div>
        {open && (
          <ul id="st-slim-menu">
            {/* Listed in the order the sections appear on the page. */}
            {[...TRACKS.map((t) => [t.id, t.name, t.color]), ...MARKS.map((m) => [...m, null])].sort((x, y) => (clips[x[0]]?.a ?? 1) - (clips[y[0]]?.a ?? 1)).map(([id, name, c]) => (
              <li key={id}><button type="button" onClick={() => { setOpen(false); go(id); }}><i style={{ background: c || "transparent" }} />{name}</button></li>
            ))}
          </ul>
        )}
        <button type="button" className="st-slim-btn" aria-expanded={open} aria-controls="st-slim-menu" onClick={() => setOpen((v) => !v)}>
          <span>{current?.name || "Services"}</span>{open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
    </>
  );
}
