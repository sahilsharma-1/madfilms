"use client";
import { useState } from "react";
import Card from "./Card";

const STEP = 9;

// `topics` holds only services that have at least one post, so a filter never opens an empty list.
export default function List({ posts, topics }) {
  const [topic, setTopic] = useState("all");
  const [count, setCount] = useState(STEP);
  const found = topic === "all" ? posts : posts.filter((p) => p.service === topic);
  const pick = (id) => { setTopic(id); setCount(STEP); };
  return (
    <>
      <div className="bl-filter" role="group" aria-label="Show posts about">
        {[["all", "All posts"], ...topics].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={topic === id} onClick={() => pick(id)}>{label}</button>
        ))}
      </div>
      <p className="bl-sr" role="status">{found.length === 1 ? "1 post" : `${found.length} posts`}</p>
      <div className="bl-grid">{found.slice(0, count).map((p, k) => <Card key={p.slug} post={p} priority={k < 3} />)}</div>
      {found.length > count && <button type="button" className="bl-more" onClick={() => setCount((c) => c + STEP)}>Load more</button>}
    </>
  );
}
