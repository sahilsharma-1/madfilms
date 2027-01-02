# MAD Company website

Marketing site for MAD Company, live at https://www.madcompany.in (Vercel project; GitHub `sahilsharma-1/madfilms`).
Next.js 16 App Router, React 19 with React Compiler, Tailwind 4, framer-motion, lucide-react, swiper. JavaScript only. `@/` maps to `src/`.
Commands: `npm run dev`, `npm run build`, `npm run lint`. No tests.

## What the company is selling

- Core message: "AI that works for your business." Custom AI agents and automation built around the client's data, tools, rules and team, with a person approving the work.
- Offers: AI agents, business automation, software/SaaS, data, and creative (motion, 3D, AI video, UGC, product films).
- Packages: MAD START (one workflow), MAD GROW (several), MAD ENTERPRISE (custom system). SaaS items are marked "Coming soon".
- MAD Studio / MAD Films is the creative arm: "Technology should work. Ideas should move."
- MAD Films leads with four video services, listed by buyer: SaaS explainers (product demos and launches), training videos (onboarding and HR), factory and industrial films (safety, process, plant tours) and infographic videos (reports and data) (owner's focus from Dec 2026). Films packages (One film, Training series, Video partner) show no prices themselves; they link to `/pricing`. Every project still gets a fixed quote.
- Main conversion is email ("Talk to MAD") to `EMAIL` in `src/data/contact.js`, the only place the address is written. The owner chose that address on Dec 30, 2026 in place of hello@madcompany.in, which is not in use. madcompany.co does not accept mail; never use it.
- Contact details, booking link, WhatsApp and social URLs all live in `src/data/contact.js`. Empty values hide their buttons.
- The MAD Films page has an enquiry form. `/api/enquiry` sends through Resend when `RESEND_API_KEY` and `ENQUIRY_FROM` are set; otherwise the form opens the visitor's email app.

## Copy conventions (homepage and agent data)

Plain, short sentences. Workflows are labelled illustrative/example; outcomes are "potential". Do not invent clients, metrics, quotes or certifications. Human approval is a recurring theme.

## Routes

| Route | Built from |
|---|---|
| `/` | `src/app/page.js`: section order lives here |
| `/agents` | `home/AgentLibrary`, `AgentExtras`, `CTA`; data in `home/agentsData.js` |
| `/madfilms` | `components/Studio/*`: light page built as a video timeline (see below) |
| `/madfilms/[service]` | One page per service in `src/data/services.js` (SaaS explainers, training videos, corporate films, motion graphics), with click-to-play samples (`Studio/SamplePlayer.jsx`, Vimeo or YouTube) |
| `/pricing` | Sale poster, monthly plans in two tabs (Reels, Landscape videos), single videos. Parts and styles are in `src/components/Pricing/`. Every number and inclusion is in `src/data/pricing.js`; change prices only when the owner says so. The sale (`SALE` there) switches off by itself after its last day, so the page is built on every visit |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.js` and `app/robots.js`; add new public routes to the sitemap |
| `/studio/madfilms` | Permanent redirect to `/madfilms` (`next.config.mjs`); old links in emails and LinkedIn still use it |
| `/studio/automate` | `components/Automate/*` (dark, pastel gradient text) |
| `/studio/reality` | `components/Reality/*` (AR/VR/3D, dark) plus `Madfilms/Reels` |
| `/api/videos` | `src/lib/vimeo.js`: Vimeo showcase. No longer used by any page |

**On every page:** `components/SaleStrip.jsx` (root layout) is the slim sale strip under the menu. It follows `SALE` in `src/data/pricing.js` and hides itself after the last day. `components/PeopleAtWork.jsx` is the section with photos of people on `/` (before `CustomAI`) and `/madfilms` (after `Explain`). Its photos are stock (`src/data/photos.js`): never call the people our team, office or clients.

## Homepage sections, top to bottom

All in `components/home3/Home3.jsx` unless noted. Copy is in `home3/data.js` or inline; styles in `home3/home3.css`.

1. `HeroX`: black hero, animated headline, particle ribbon (canvas)
2. `StudioIntro` (`#studio`): "Creative studio", introduces MAD Films with a button to /madfilms
3. `Cards`: 8 tall cards; the `CARDS` and `CARD_IMG` lists are in Home3.jsx
4. `VideoBand`: Vimeo embed; its ID is the `VIDEO_ID` inside the function (the exported top-level `VIDEO_ID` is an unused placeholder)
5. `CustomAI` (`#custom`): "Not another AI tool"
6. `AgentWorkforce` (`#workers`, `components/agents/`): industry tabs, categories, agent cards, detail panel. Data: `src/data/agents.js` (20 agents), `src/data/industries.js`. Styles: `workforce.css`
7. `Automate` (`#automate`): task tabs from `TASKS`
8. `HowCustom`
9. `Packages` (`#packages`, `#saas`)
10. `MadFilmsBand` (`#madfilms`, `home2/Sections2.jsx`): includes `VimeoFeature`, showing the first three films in `src/data/films.js`
11. `Journey` (`#about`)
12. `Work` (`#work`)
13. `Process` (`#process`)
14. `RoiAndContact` (`#contact`)
15. `home/Footer.jsx`

## Visual style (homepage and MAD Films)

Owner's reference: https://sahil-sharma-portfolio.vercel.app, "decent and aesthetic, like Accenture".
Black, cream and white sections with one violet accent (#7a2be8 on light, #b98aff on dark). Hero titles in bold uppercase Inter; section headings in Fraunces with the last words in violet italics (`<em>`). Small label with a short line above headings, thin rules, square corners, muted photos that gain colour on hover. Fonts are in `src/app/fonts.js`. Avoid loud full-colour sections.

## MAD Films page

- Scrolling moves a playhead along a fixed timeline (`Timeline.jsx`). Its `TRACKS` ids must match section ids. Phones get a progress bar and service menu.
- `Hero.jsx` (resizable reel, headline wraps around it; it plays the silent loop `/films/saas-loop.mp4`, listed in `REEL`), `Explain.jsx` (`Explain`: SaaS, training and infographic services, right after the hero; `Plans`: packages, before the enquiry form), `Tracks.jsx` (five service demos), `Showcase.jsx` (films, case studies, process), `Enquiry.jsx`.
- Section order: Hero, Films ("Our work"), Explain, Edit, Motion, Space, Social, Decks, Work, Process, Plans, Enquiry. The timeline puts every clip in one shared lane, so `--tl` is 3.3rem on desktop. The page uses `<Footer films />`, which swaps the Solutions and Industries columns for MAD Films links; other pages keep the default footer.
- Styles in `studio.css`, scoped under `.st`. See "Visual style".
- Films are hand-picked in `src/data/films.js`; posters and light clips are in `/public/films/`. Keep clips under about 3 MB.

## Shared pieces

- Navbar: `components/MAD COMPANY/Navbar.jsx` (space in folder name). On the homepage it is `adaptive`: it reads `data-tone="light|dark"` from the section beneath, so every homepage section needs that attribute.
- CSS scopes: `.mx` (`home.css`), `.h2` (`home2.css`), `.m3-*` (`home3.css`), `.wf-*` (`workforce.css`). Later blocks in `home3.css` and `studio.css` override earlier ones; edit the last block.
- Photos: `src/data/imagery.js` maps slots to `/public/media/<n>.jpg`, then a Pexels URL. Used through `<Photo slot="hr" />`.
- Motion helpers: `home/shared.jsx` (`EASE`, `useLive`, `useStepper`); `Reveal` and `Head` from Home3.jsx. Respect reduced motion.
- Vercel is case-sensitive: the folder is `/images/Carousel/`, capital C.

## Easy to edit the wrong file

These are NOT rendered anywhere (older homepage versions), so edits to them do not show on the site:

- `home2/`: `AgentsExplorer`, `Hero2`, `CompanyStory`, `Sections1`, `agentsData2.js` and their CSS. In `Sections2`, only `MadFilmsBand` is used.
- `home/`: everything except `AgentLibrary`, `AgentExtras`, `CTA`, `Footer`, `shared.jsx`, `content.js`, `agentsData.js`, `home.css`
- `home3/Home3.jsx`: `Hero3` and `Workers`
- `Madfilms/`: everything except `Reels` (used by MAD Reality). The old Films page

The live equivalent of `AgentsExplorer` is `Automate` in Home3.jsx.

## Photos and services
- Real stock photos live in `src/data/photos.js` (Pexels, credits kept there). Swap one by saving `/public/media/people/<key>.jpg` and changing its `src`. `next.config.mjs` allows images.pexels.com for next/image.
- Service copy lives in `src/data/services.js`. Only list samples that are real MAD work and fit the service; no invented clients, results, prices or reviews.
- Samples MAD made only to show a style (like the made-up app Okaylane) sit in a service's `youtube` list with a `poster` in `public/samples/` (small WebP) and a `note` that says they are samples; never present them as client work.
- MAD Films' YouTube channel is `YOUTUBE` in `src/data/contact.js` (also shown as the footer's YouTube icon).
- The enquiry form (`app/api/enquiry/route.js`) sends to `EMAIL` in `src/data/contact.js` through Resend; without RESEND_API_KEY and ENQUIRY_FROM it falls back to the visitor's email app, to the same address.
