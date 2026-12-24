import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Body from "@/components/Blog/Body";
import Card from "@/components/Blog/Card";
import { SERVICES, formatDate, getPost, getPosts, parseBody } from "@/lib/blog";
import { mailto } from "@/data/contact";

// Blog topic -> its service page under /madfilms (src/data/services.js).
const SERVICE_PAGE = { saas: "saas-explainer-videos", training: "training-videos", corporate: "corporate-films", motion: "motion-graphics" };

const SITE = "https://madcompany.in";

// Only the posts that exist at build time are pages. Any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    metadataBase: new URL(SITE),
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.title, description: post.description, url, images: [post.image], publishedTime: post.date },
  };
}

export default async function PostPage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const service = SERVICES[post.service];
  const blocks = parseBody(post.body);
  const sections = blocks.filter((b) => b.type === "h2");
  const others = getPosts().filter((p) => p.slug !== post.slug);
  // Same service first, then the newest of the rest.
  const related = [...others.filter((p) => p.service === post.service), ...others.filter((p) => p.service !== post.service)].slice(0, 3);
  const org = { "@type": "Organization", name: "MAD Company", url: SITE };
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, description: post.description, datePublished: post.date,
    image: `${SITE}${post.image}`, mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    author: post.author ? { "@type": "Person", name: post.author } : org, publisher: org,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bl-hero bl-hero-post" data-tone="dark">
          <div className="bl-wrap">
            <p className="bl-crumb"><Link href="/blog">Blog</Link> / {service.label}</p>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
            <p className="bl-meta">{post.author ? `${post.author} · ` : ""}<time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read</p>
          </div>
        </header>
        <div className="bl-sec bl-post" data-tone="light">
          <div className="bl-wrap bl-cols">
            <nav className="bl-toc" aria-label="In this post">
              <p>In this post</p>
              <ul>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.plain}</a></li>)}</ul>
            </nav>
            <div className="bl-body">
              <div className="bl-cover"><Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1000px) 46rem, 100vw" priority /></div>
              <Body blocks={blocks} />
            </div>
          </div>
        </div>
      </article>
      <section className="bl-cta" data-tone="light" aria-labelledby="bl-cta-t">
        <div className="bl-wrap">
          <h2 id="bl-cta-t">{service.ask}</h2>
          <p>Tell us what it&rsquo;s for and who will watch it. We reply by email with a fixed quote.</p>
          <p className="bl-cta-links">
            <Link className="bl-btn" href="/madfilms#contact">Start an enquiry</Link>
            {SERVICE_PAGE[post.service] && <Link href={`/madfilms/${SERVICE_PAGE[post.service]}`}>See {service.label.toLowerCase()} and samples</Link>}
            <a href={mailto(`Enquiry: ${service.label}`)}>Or write to us</a>
          </p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bl-sec" data-tone="light" aria-labelledby="bl-next-t">
          <div className="bl-wrap">
            <h2 id="bl-next-t" className="bl-next">Read next</h2>
            <div className="bl-grid">{related.map((p) => <Card key={p.slug} post={{ ...p, label: SERVICES[p.service].label, dateText: formatDate(p.date) }} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
