"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PHOTOS } from "@/data/photos";

/* The four MAD Films services as tabs. Each panel links to the service's own page. */
export default function ServiceChooser() {
  const [on, setOn] = useState(0);
  const s = SERVICES[on];
  const photo = PHOTOS[s.photo];
  const n = s.samples.length + (s.youtube?.length || 0);
  const key = (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const next = (on + d + SERVICES.length) % SERVICES.length;
    setOn(next);
    document.getElementById(`sc-tab-${next}`)?.focus();
  };
  return (
    <div className="sc">
      <div role="tablist" aria-label="MAD Films services" className="sc-tabs" onKeyDown={key}>
        {SERVICES.map((x, i) => (
          <button key={x.slug} id={`sc-tab-${i}`} role="tab" type="button" aria-selected={i === on} aria-controls="sc-panel" tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
            <span>{String(i + 1).padStart(2, "0")}</span>{x.short}
          </button>
        ))}
      </div>
      <div id="sc-panel" role="tabpanel" aria-labelledby={`sc-tab-${on}`} className="sc-panel">
        <div className="sc-photo"><Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="sc-copy">
          <p className="st-for">{s.for}</p>
          <h3>{s.name}</h3>
          <p>{s.lead}</p>
          <ul className="st-gets" aria-label={`What you get with ${s.name}`}>{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
          <Link href={`/madfilms/${s.slug}`} className="st-go">{n > 0 ? `See ${s.short.toLowerCase()} and play samples` : `See ${s.short.toLowerCase()}`} <i><ArrowRight size={16} /></i></Link>
        </div>
      </div>
    </div>
  );
}
