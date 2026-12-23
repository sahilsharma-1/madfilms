import { Check } from "lucide-react";
import { Cards } from "../Site/ui";
import { VIDEO_SERVICES } from "@/data/services";

export default function VideoServices() {
  return (
    <>
      <Cards title="Creative solutions for every story." lead="From first idea to final cut, for every screen and every kind of video." items={VIDEO_SERVICES.map((v) => ({ ...v, href: `#video-${v.id}` }))} />
      <section className="s-wrap v-types" aria-labelledby="types-t">
        <h2 id="types-t">Every type of video we make</h2>
        <ul>{VIDEO_SERVICES.map((v) => <li key={v.id} id={`video-${v.id}`}><h3>{v.title}</h3><ul>{v.types.map((t) => <li key={t}><Check size={15} aria-hidden />{t}</li>)}</ul></li>)}</ul>
        <p>Need something that isn&rsquo;t listed? <a href="#contact">Ask us</a>.</p>
      </section>
    </>
  );
}
