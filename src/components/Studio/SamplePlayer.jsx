"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { player, poster } from "@/data/films";

/* A real MAD film that plays in place. The Vimeo player only loads after a click, so the page stays fast. */
// `film` is either a Vimeo film from src/data/films.js, or { yt, title, kind, len, tall, poster } for a YouTube video.
// `poster` is an optional cover image in /public; without it the YouTube thumbnail is used.
export default function SamplePlayer({ film }) {
  const [on, setOn] = useState(false);
  const src = film.yt ? `https://www.youtube-nocookie.com/embed/${film.yt}?autoplay=1&rel=0&playsinline=1` : player(film.id);
  const img = film.poster || (film.yt ? `https://i.ytimg.com/vi/${film.yt}/${film.tall ? "oardefault" : "hqdefault"}.jpg` : poster(film.id));
  return (
    <figure className={`sv-player ${film.tall ? "is-tall" : ""}`}>
      <div className="sv-frame">
        {on
          ? <iframe src={src} title={film.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          : <button type="button" onClick={() => setOn(true)} aria-label={`Play ${film.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt="" loading="lazy" />
            <i><Play size={22} fill="currentColor" /></i>
          </button>}
      </div>
      <figcaption><b>{film.title}</b><span>{film.kind}, {film.len}</span></figcaption>
    </figure>
  );
}
