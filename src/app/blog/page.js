import List from "@/components/Blog/List";
import { SERVICES, formatDate, getPosts } from "@/lib/blog";

const TITLE = "Blog";
const DESCRIPTION = "Practical guides to SaaS explainers, training videos, corporate films and motion graphics: what they cost, what to include and how to plan them.";
export const metadata = {
  metadataBase: new URL("https://madcompany.in"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/blog", images: ["/films/og.jpg"] },
};

export default function BlogPage() {
  // The list runs in the browser, so send it only what the cards show and not the full text.
  const posts = getPosts().map(({ slug, title, description, service, date, image, minutes }) => (
    { slug, title, description, service, date, image, minutes, label: SERVICES[service].label, dateText: formatDate(date) }
  ));
  const topics = Object.entries(SERVICES).filter(([id]) => posts.some((p) => p.service === id)).map(([id, s]) => [id, s.label]);
  return (
    <>
      <section className="bl-hero" data-tone="dark">
        <div className="bl-wrap">
          <p className="bl-eyebrow">Blog</p>
          <h1>Plan a better <em>video.</em></h1>
          <p>What it costs, what to put in it and how to brief it. For teams buying explainers, training videos, corporate films and motion graphics.</p>
        </div>
      </section>
      <section className="bl-sec" data-tone="light" aria-label="Posts">
        <div className="bl-wrap"><List posts={posts} topics={topics} /></div>
      </section>
    </>
  );
}
