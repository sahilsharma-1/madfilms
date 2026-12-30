import { SERVICES } from "@/data/services";
import { getPosts } from "@/lib/blog";

const SITE = "https://madcompany.in";

// Every public page. Blog posts are added automatically from src/content/blog.
export default function sitemap() {
  const pages = [
    ["/", 1], ["/madfilms", 0.9], ["/pricing", 0.8],
    ...SERVICES.map((s) => [`/madfilms/${s.slug}`, 0.8]),
    ["/blog", 0.7], ["/agents", 0.7], ["/studio/automate", 0.6], ["/studio/reality", 0.6],
  ];
  const posts = getPosts().map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: new Date(`${p.date}T00:00:00Z`), changeFrequency: "yearly", priority: 0.6 }));
  return [...pages.map(([path, priority]) => ({ url: `${SITE}${path === "/" ? "" : path}`, lastModified: new Date(), changeFrequency: "monthly", priority })), ...posts];
}
