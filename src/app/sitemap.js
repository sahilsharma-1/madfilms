import { SERVICES } from "@/data/services";

const SITE = "https://madcompany.in";

// Every public page. Add new routes here (the blog adds its own posts).
export default function sitemap() {
  const pages = [
    ["/", 1], ["/madfilms", 0.9],
    ...SERVICES.map((s) => [`/madfilms/${s.slug}`, 0.8]),
    ["/agents", 0.7], ["/studio/automate", 0.6], ["/studio/reality", 0.6],
  ];
  return pages.map(([path, priority]) => ({ url: `${SITE}${path === "/" ? "" : path}`, lastModified: new Date(), changeFrequency: "monthly", priority }));
}
