"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plan } from "./Bits";

/* Swaps the monthly plans between video types. Both panels are in the page, so search engines read them all.
   Arrow keys, Home and End move between the tabs. */
export default function PlanTabs({ tabs }) {
  const [on, setOn] = useState(0);
  const key = (e) => {
    const to = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = (to + tabs.length) % tabs.length;
    setOn(next);
    document.getElementById(`pr-tab-${tabs[next].id}`)?.focus();
  };
  return (
    <div className="pr-swap">
      <div role="tablist" aria-label="Type of monthly plan" className="pr-tabs" onKeyDown={key}>
        {tabs.map((t, i) => (
          <button key={t.id} id={`pr-tab-${t.id}`} role="tab" type="button" aria-selected={i === on} aria-controls={`pr-panel-${t.id}`} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
            <b>{t.label}</b><span>{t.hint}</span>
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} id={`pr-panel-${t.id}`} role="tabpanel" aria-labelledby={`pr-tab-${t.id}`} hidden={i !== on} className={`pr-panel pr-panel-${t.id}`}>
          {t.plans.map((p) => <Plan key={p.name} p={p} />)}
          <figure className="pr-media">
            <div>{t.media.map((m) => <Image key={m.src} src={m.src} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 900px) 60vw, 25vw" />)}</div>
            <figcaption>{t.caption} <Link href={t.href}>{t.link}</Link></figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}
