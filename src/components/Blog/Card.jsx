import Image from "next/image";
import Link from "next/link";

export default function Card({ post, priority = false }) {
  return (
    <article className="bl-card">
      <div className="bl-card-img"><Image src={post.image} alt="" fill sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw" priority={priority} /></div>
      <p className="bl-tag">{post.label}</p>
      <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
      <p>{post.description}</p>
      <p className="bl-meta"><time dateTime={post.date}>{post.dateText}</time> · {post.minutes} min read</p>
    </article>
  );
}
