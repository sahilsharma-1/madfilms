"use client";
import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import FilmDialog from "./FilmDialog";

export default function Band({ label, title, lead, img, film, children }) {
  const [open, setOpen] = useState(null);
  return (
    <section className="s-band" aria-labelledby="band-t">
      <Image src={img} alt="" fill sizes="100vw" />
      <div className="s-wrap"><p className="s-eyebrow">{label}</p><h2 id="band-t">{title}</h2><p>{lead}</p>{children}</div>
      <button type="button" className="s-reel-play" onClick={() => setOpen(film)} aria-label={`Play ${film.title}`}><Play size={24} fill="currentColor" /></button>
      <FilmDialog film={open} onClose={() => setOpen(null)} />
    </section>
  );
}
