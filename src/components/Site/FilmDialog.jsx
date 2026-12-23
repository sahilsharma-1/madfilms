"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { player } from "@/data/films";

export default function FilmDialog({ film, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (film) ref.current?.showModal(); }, [film]);
  return (
    <dialog ref={ref} className="s-dialog" aria-label={film?.title} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) ref.current.close(); }}>
      {film && <div><iframe src={player(film.id)} title={film.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /><button type="button" onClick={() => ref.current.close()} aria-label="Close film"><X size={20} /></button></div>}
    </dialog>
  );
}
