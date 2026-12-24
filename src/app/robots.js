export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }], sitemap: "https://madcompany.in/sitemap.xml", host: "https://madcompany.in" };
}
