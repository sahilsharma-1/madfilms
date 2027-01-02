import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PHOTOS } from "@/data/photos";
import "./PeopleAtWork.css";

/* Photos of people at work, on the homepage and on /madfilms. The first card is the wide one.
   These are stock photos, so the words say what MAD makes and who it helps. Don't call anyone here our team, our
   office or a client, and don't add names, job titles or quotes. For photos from MAD's own office, add them to
   data/photos.js and change `photo` below; then the words can say so. */
const SETS = {
  home: {
    eyebrow: "Where it helps", title: "AI takes the routine.", em: "People do the rest.",
    lead: "The systems we build sit inside an ordinary working day. Your team keeps the decisions, and the repeat work gets done for them.",
    cards: [
      { photo: "session", t: "In the meeting", d: "Numbers and reports are ready before anyone asks for them.", href: "#automate", link: "See what we automate" },
      { photo: "hr", t: "At the desk", d: "Hiring and paperwork, without the copying and pasting.", href: "#workers", link: "Meet the agents" },
      { photo: "acc", t: "In the inbox", d: "Every enquiry gets a reply, and a person approves it.", href: "#custom", link: "How it works" },
    ],
  },
  films: {
    eyebrow: "Made for people", title: "Videos for", em: "real workdays.",
    lead: "A new joiner on day one, or a buyer between two calls. We start with the person who has to watch.",
    cards: [
      { photo: "shoot", t: "On location", d: "Your people and your workplace, filmed where the work happens.", href: "/madfilms/corporate-films", link: "Corporate films" },
      { photo: "sales", t: "In the sales call", d: "An explainer that makes your product clear in a minute.", href: "/madfilms/saas-explainer-videos", link: "SaaS explainers" },
      { photo: "order", t: "On day one", d: "Training that people can watch at their own desk.", href: "/madfilms/training-videos", link: "Training videos" },
    ],
  },
};

export default function PeopleAtWork({ set }) {
  const s = SETS[set];
  return (
    <section className="pw" data-tone="light" aria-labelledby={`pw-${set}`}>
      <div className="pw-wrap">
        <div className="pw-top">
          <div><p className="pw-eye">{s.eyebrow}</p><h2 id={`pw-${set}`}>{s.title} <em>{s.em}</em></h2></div>
          <p className="pw-lead">{s.lead}</p>
        </div>
        <ul className="pw-grid">
          {s.cards.map((c, i) => (
            <li key={c.t}>
              <Link href={c.href}>
                <span className="pw-photo"><Image src={PHOTOS[c.photo].src} alt={PHOTOS[c.photo].alt} fill sizes={i ? "(max-width: 767px) 50vw, 25vw" : "(max-width: 767px) 100vw, 50vw"} /></span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <span className="pw-go">{c.link} <ArrowRight size={15} aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
