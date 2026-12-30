"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import { FILMS, player, poster } from "@/data/films";
import { REELS, reelUrl } from "@/data/reels";
import { SOCIAL } from "@/data/contact";

/*
  The four video sliders on /madfilms share one design: a heading on the left, arrows and a count on
  the right, then a row of cards that scrolls sideways. Each card is the video with its title under it,
  so nothing sits on top of the player. `shape` sets the card size: tall (Shorts), phone (reels),
  wide (Our work) and cut (Film and edit). Videos load only when someone taps play.
*/
function Rail({ id, shape, tone, eyebrow, title, em, text, count, label, children, foot }) {
  const row = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const check = useCallback(() => {
    const r = row.current;
    if (!r) return;
    setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [check]);
  const by = (d) => row.current.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section id={id} className={`st-sec st-rail st-rail-${shape}`} data-tone={tone} aria-labelledby={`${id}-t`}>
      <div className="st-wrap st-rail-top">
        <div><p className="st-eyebrow">{eyebrow}</p><h2 id={`${id}-t`}>{title} <em>{em}</em></h2></div>
        <div>
          <p>{text}</p>
          <div className="st-rail-bar">
            <div className="st-arrows">
              <button type="button" onClick={() => by(-1)} disabled={edge.start} aria-label={`Previous ${label}`}><ArrowLeft size={20} /></button>
              <button type="button" onClick={() => by(1)} disabled={edge.end} aria-label={`More ${label}`}><ArrowRight size={20} /></button>
            </div>
            <span className="st-rail-count">{count}</span>
          </div>
        </div>
      </div>
      <ul className="st-rail-row" ref={row} onScroll={check}>{children}</ul>
      {foot}
    </section>
  );
}

/* One card: a poster with a play button until tapped, then the player in the same frame. */
function Card({ on, onPlay, img, alt, title, meta, link, n, children }) {
  return (
    <li className="st-card" data-on={on ? 1 : 0}>
      <div className="st-card-media">
        {on ? children : (
          <button type="button" onClick={onPlay} aria-label={`Play ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt={alt || ""} loading="lazy" />
            <i className="st-card-play"><Play size={18} fill="currentColor" /></i>
            {n && <b className="st-card-n">{n}</b>}
          </button>
        )}
      </div>
      <div className="st-card-cap">
        <div><b>{title}</b>{meta && <span>{meta}</span>}</div>
        {link}
      </div>
    </li>
  );
}

/* Social and UGC: published Nestlé Careers Shorts, played in place. */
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
  return (
    <Rail id="social" shape="tall" tone="light" eyebrow="Social and UGC" title="Made to stop" em="the thumb." label="shorts" count={`${SHORTS.length} Shorts`}
      text="Vertical video, UGC and campaign cutdowns that earn the first second. These Shorts are live on the Nestlé Careers channel.">
      {SHORTS.map((s) => (
        <Card key={s.id} on={on === s.id} onPlay={() => setOn(s.id)} title={s.t} meta="Nestlé Careers"
          img={`https://i.ytimg.com/vi/${s.id}/${s.tall ? "oardefault" : "hqdefault"}.jpg`}>
          <iframe src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1`} title={s.t} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
        </Card>
      ))}
    </Rail>
  );
}

/* Our reels: MAD Company's own Instagram reels, served from this site so they start fast and muted. */
function Reel({ r, on, onPlay }) {
  const v = useRef(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {});
    return () => el.pause();
  }, [on]);
  return (
    <Card on={on} onPlay={onPlay} img={`/reels/${r.file}.webp`} title={r.t}
      link={<a href={reelUrl(r)} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${r.t} on Instagram`}><FaInstagram size={16} /><ArrowUpRight size={14} /></a>}>
      <video ref={v} src={`/reels/${r.file}.mp4`} poster={`/reels/${r.file}.webp`} muted playsInline controls preload="none" aria-label={r.t} />
    </Card>
  );
}
export function Reels() {
  const [on, setOn] = useState(null);
  return (
    <Rail id="reels" shape="phone" tone="dark" eyebrow="On Instagram" title="Fresh from" em="our feed." label="reels" count={`${REELS.length} reels`}
      text="Every reel from MAD Company's Instagram. Tap one to play it here; the sound starts off."
      foot={<div className="st-wrap"><a className="st-go st-rail-more" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">Follow @madcompany.in <i><ArrowUpRight size={16} /></i></a></div>}>
      {REELS.map((r) => <Reel key={r.file} r={r} on={on === r.file} onPlay={() => setOn(r.file)} />)}
    </Rail>
  );
}

/* Films from MAD's Vimeo, split into two sliders by `cut` in data/films.js. */
function FilmRail({ cut, ...rail }) {
  const [on, setOn] = useState(null);
  const list = FILMS.filter((f) => f.cut === cut);
  return (
    <Rail {...rail} label="films" count={`${list.length} films`}>
      {list.map((f, k) => (
        <Card key={f.id} on={on === f.id} onPlay={() => setOn(f.id)} img={poster(f.id)} title={f.title} meta={`${f.kind} · ${f.len}`}
          n={cut === "edit" ? `Cut ${String(k + 1).padStart(2, "0")}` : null}>
          <iframe src={player(f.id)} title={f.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </Card>
      ))}
    </Rail>
  );
}
export function Films() {
  return <FilmRail cut="motion" id="films" shape="wide" tone="light" eyebrow="Our work" title="Frames" em="that move."
    text="Event motion, product teasers and explainers. Tap a film to play it here." />;
}
export function Edit() {
  return <FilmRail cut="edit" id="edit" shape="cut" tone="light" eyebrow="Film and edit" title="The edit is where it" em="becomes a film."
    text="Brand films, event cuts, adverts and promos. We shape the story, the colour and the pace." />;
}
