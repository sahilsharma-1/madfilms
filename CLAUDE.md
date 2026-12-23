# MAD Company website

Marketing site for MAD Company, live at https://www.madcompany.in (Vercel project; GitHub `sahilsharma-1/madfilms`).
Next.js 16 App Router, React 19 with React Compiler, Tailwind 4, framer-motion, lucide-react, swiper. JavaScript only. `@/` maps to `src/`.
Commands: `npm run dev`, `npm run build`, `npm run lint`. No tests.

## What the company is selling

- Core message: "AI that works for your business." Custom AI agents and automation built around the client's data, tools, rules and team, with a person approving the work.
- Offers: AI agents, business automation, software/SaaS, data, and creative (motion, 3D, AI video, UGC, product films).
- Packages: MAD START (one workflow), MAD GROW (several), MAD ENTERPRISE (custom system). SaaS items are marked "Coming soon".
- MAD Studio / MAD Films is the creative arm: "Technology should work. Ideas should move."
- Main conversion is email to hello@madcompany.in ("Talk to MAD"). madcompany.co does not accept mail; never use it.
- Contact details, booking link, WhatsApp and social URLs all live in `src/data/contact.js`. Empty values hide their buttons.
- The MAD Films page has an enquiry form. `/api/enquiry` sends through Resend when `RESEND_API_KEY` and `ENQUIRY_FROM` are set; otherwise the form opens the visitor's email app.

## Copy conventions (homepage and agent data)

Plain, short sentences. Workflows are labelled illustrative/example; outcomes are "potential". Do not invent clients, metrics, quotes or certifications. Human approval is a recurring theme.

## Routes

| Route | Built from |
|---|---|
| `/` | `src/app/page.js`: section order lives here |
| `/agents` | `Site/Hero`, `agents/AgentWorkforce`, `Site/ui` |
| `/studio/madfilms` | `Site/Hero`, `Studio/VideoServices`, `Studio/Tracks`, `Studio/Showcase`, `Studio/Enquiry` |
| `/studio/automate`, `/studio/reality` | `Site/Hero` and `Site/ui`; copy in `src/data/services.js` |
| `/api/enquiry` | MAD Films form, sent through Resend |
| `/api/videos` | Vimeo showcase. No longer used by any page |

## Shared design (`src/components/Site/`)

- `site.css`: theme tokens and every `.s-*` style. Loaded once in `src/app/layout.js`; each page's `<main>` has class `s`.
- `Hero.jsx`: headline plus tilted glass screen. `ui.jsx`: `Cards`, `Rows`, `Steps`, `Tools`, `Faq`, `Strip`, `Cta`, `Btn`. `Band.jsx`: wide film banner. `FilmDialog.jsx`: Vimeo pop-up.
- `src/data/services.js`: company services (also the nav menu), all video types, and the Automate and Reality copy.
- Navbar: `components/MAD COMPANY/Navbar.jsx` (space in folder name). Footer: `components/home/Footer.jsx`.

## Homepage sections, top to bottom

`Hero`, `Cards` (company services), `Automate` (`#automate`), `CustomAI` (`#custom`), `Packages` (`#packages`, `#saas`), `Band` (MAD Films), `Work` (`#work`), `Process` (`#process`), `Strip`, `RoiAndContact` (`#contact`), `Footer`.
`Automate`, `CustomAI`, `Packages`, `Work`, `Process`, `RoiAndContact` are in `components/home3/Home3.jsx`; copy in `home3/data.js` or inline.

## Visual style (whole site)

Owner's reference is a mockup: light and airy, soft blue, lavender and peach glows, navy text, Onest font, headline second line in a blue-to-violet gradient, orange main button and small labels, navy pill buttons, white rounded photo cards with a line icon and round arrow. Do not copy the mockup's invented claims (view counts, client logos).

## Other shared pieces

- Films are hand-picked in `src/data/films.js`; posters and light clips are in `/public/films/`. Keep clips under about 3 MB.
- Agents: `src/data/agents.js` (20) and `src/data/industries.js`. The grid shows 8 first, then "Show all".
- In `home3.css` and `workforce.css` the last block is the current theme and overrides earlier ones; edit that block.
- Photos: `src/data/imagery.js` maps slots to `/public/media/<n>.jpg`, then a Pexels URL. Used through `<Photo slot="hr" />`.
- Respect reduced motion. Vercel is case-sensitive: the folder is `/images/Carousel/`, capital C.

## Easy to edit the wrong file

These are NOT rendered anywhere (older versions):

- `home2/`: every component (`home2.css` is still loaded by the homepage)
- `home/`: everything except `Footer`, `shared.jsx` and whatever live files import from there
- `home3/Home3.jsx`: every section not listed above (`HeroX`, `VideoBand`, `HowCustom`, `StudioIntro`, `Journey`, ...)
- `Madfilms/`, `Automate/`, `Reality/`: the old pages
