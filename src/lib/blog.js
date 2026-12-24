import fs from "node:fs";
import path from "node:path";

/* Blog posts are Markdown files in src/content/blog. One file is one post, and the file name is its link.
   To add a post, copy _template.md in that folder. Files starting with "_" are skipped.
   Pages are built ahead of time, so a new post appears after the next deploy. */
const DIR = path.join(process.cwd(), "src/content/blog");

export const SERVICES = {
  saas: { label: "SaaS explainers", ask: "Planning a SaaS explainer?" },
  training: { label: "Training videos", ask: "Planning training videos?" },
  corporate: { label: "Corporate films", ask: "Planning a corporate or factory film?" },
  motion: { label: "Motion graphics", ask: "Planning a motion graphics film?" },
};

const REQUIRED = ["title", "description", "service", "date", "image", "imageAlt"];

function readPost(file) {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Blog post ${file}: the block between the two --- lines at the top is missing.`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  // Stop the build with a clear message rather than publish a half-filled post.
  for (const key of REQUIRED) if (!meta[key]) throw new Error(`Blog post ${file}: "${key}" is missing.`);
  if (!SERVICES[meta.service]) throw new Error(`Blog post ${file}: service must be one of ${Object.keys(SERVICES).join(", ")}.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date) || Number.isNaN(Date.parse(meta.date))) throw new Error(`Blog post ${file}: date must look like 2027-01-31.`);
  const body = m[2].trim();
  return { ...meta, slug: file.replace(/\.md$/, ""), body, minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)) };
}

/** All posts, newest first. */
export function getPosts() {
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const getPost = (slug) => getPosts().find((p) => p.slug === slug);

export const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`]/g, "");
const slugify = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cells = (row) => row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

const HEADING = /^(#{2,3})\s+(.*)$/;
const BULLET = /^[-*]\s+/;
const NUMBER = /^\d+\.\s+/;
const DIVIDER = /^\s*\|?[\s:|-]+\|[\s:|-]*$/;

/** The small part of Markdown the posts use: ## and ### headings, paragraphs, lists and tables. */
export function parseBody(body) {
  const lines = body.split("\n");
  const blocks = [];
  let i = 0;
  const takeWhile = (test) => { const out = []; while (i < lines.length && test(lines[i])) out.push(lines[i++]); return out; };
  while (i < lines.length) {
    const line = lines[i];
    const h = line.match(HEADING);
    if (!line.trim()) i++;
    else if (h) { blocks.push({ type: h[1].length === 2 ? "h2" : "h3", text: h[2], plain: plain(h[2]), id: slugify(h[2]) }); i++; }
    else if (BULLET.test(line)) blocks.push({ type: "ul", items: takeWhile((l) => BULLET.test(l)).map((l) => l.replace(BULLET, "")) });
    else if (NUMBER.test(line)) blocks.push({ type: "ol", items: takeWhile((l) => NUMBER.test(l)).map((l) => l.replace(NUMBER, "")) });
    else if (line.startsWith("|") && DIVIDER.test(lines[i + 1] || "")) {
      const [head, , ...rows] = takeWhile((l) => l.startsWith("|"));
      blocks.push({ type: "table", head: cells(head), rows: rows.map(cells) });
    } else {
      // Always take the first line, so an unexpected line can never stall the loop.
      const text = [lines[i++], ...takeWhile((l) => l.trim() && !HEADING.test(l) && !BULLET.test(l) && !NUMBER.test(l) && !l.startsWith("|"))];
      blocks.push({ type: "p", text: text.join(" ") });
    }
  }
  return blocks;
}
