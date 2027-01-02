// Every price on /pricing lives here. Change a number once and the page, the search listing and the WhatsApp
// messages follow. `price` is the regular price in whole rupees. The sale price is worked out from it, unless `sale` sets it.
// `from: true` shows "from", for work whose scope varies.
// Copy rules: no made-up older prices, no client results, no countdowns or "only a few left". Say nothing about
// GST registration; the page only says that any tax is shown on the quote.

export const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// The New Year sale. The poster, the sale prices and the strip under the top menu (components/SaleStrip.jsx) switch off
// by themselves after `lastDay`, India time.
// To move the end, change `lastDay` here and nowhere else.
// The poster says "at least" 40% off, because everything with its own `sale` price is cut by more.
// A monthly plan booked by `lastDay` keeps its sale price for `months` months, then costs the regular price.
export const SALE = { name: "New Year", lastDay: "2027-01-15", off: 0.4, months: 3 };
const day = (iso, plus = 0, year = false) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plus);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", ...(year && { year: "numeric" }), timeZone: "UTC" });
};
export const SALE_UNTIL = day(SALE.lastDay);              // "Jan 15"
export const SALE_UNTIL_FULL = day(SALE.lastDay, 0, true); // "Jan 15, 2027"
export const REGULAR_FROM = day(SALE.lastDay, 1);         // "Jan 16"
export const SALE_END = Date.parse(`${SALE.lastDay}T23:59:59.999+05:30`);
export const saleOn = (now = Date.now()) => now <= SALE_END;

// Adds what the page shows today: `now` (the price to charge), `later` (the regular price, during the sale only),
// `text` (the line under the name) and `msg` (the WhatsApp message, which names the plan and its price).
export function priced(p, on = saleOn()) {
  const now = on ? p.sale ?? Math.round(p.price * (1 - SALE.off)) : p.price;
  const amount = `${p.from ? "from " : ""}${rupees(now)}${p.monthly ? " a month" : ""}`;
  const one = p.each && now / p.each[0];
  return {
    ...p, now, later: on ? p.price : null, until: SALE_UNTIL,
    text: p.each ? `${p.d} Comes to ${p.from || one % 1 ? "about " : ""}${rupees(Math.round(one))} a ${p.each[1]}.` : p.d,
    msg: on ? `Hi MAD Company, I would like the ${SALE.name} price on ${p.ask} (${amount}${p.monthly ? ` for the first ${SALE.months} months` : ""}).` : `Hi MAD Company, I would like a quote for ${p.ask} (${amount}).`,
  };
}

// Monthly plans. `ask` completes the WhatsApp message. `each` works out the price of one video.
export const REEL_PLANS = [
  { name: "6 reels a month", for: "Regular posting", price: 20000, sale: 10000, monthly: true, each: [6, "reel"], ask: "the 6 reels a month plan",
    d: "One or two reels a week.",
    has: ["Topics planned with you each month", "Script, edit, captions and cover", "One look across every reel", "One round of changes on each reel"] },
];
export const LANDSCAPE_PLANS = [
  { name: "2 landscape videos a month", for: "One product, one pitch", price: 28000, sale: 8000, from: true, monthly: true, each: [2, "video"], ask: "the 2 landscape videos a month plan",
    d: "Two 60 second videos.",
    has: ["Made wide, 16:9", "Script and storyboard", "Voiceover in one language, music and captions", "Two rounds of changes on each video"] },
  { name: "4 landscape videos a month", for: "SaaS and sales teams", price: 40000, sale: 14000, monthly: true, each: [4, "video"], ask: "the 4 landscape videos a month plan",
    d: "Four 60 second videos, one a week.",
    has: ["Made wide, 16:9", "Script and storyboard", "Voiceover in one language, music and captions", "Two rounds of changes on each video"] },
];
export const COMBO = { name: "8 reels and an explainer", for: "Both together", price: 35000, sale: 18000, from: true, monthly: true, ask: "the 8 reels and an explainer plan",
  d: "Two reels a week and one new 60 second explainer every month.",
  has: ["Everything in the reels plan", "One 60 second explainer a month", "Script, voiceover and music for it", "Two rounds of changes on the explainer"] };

// Single videos.
export const VIDEOS = [
  { name: "60 second explainer", for: "SaaS, products and launches", price: 15000, sale: 5000, from: true, ask: "a 60 second explainer",
    d: "An explainer, product demo or motion graphics video, animated from your brief.",
    has: ["Script and storyboard", "Voiceover in one language, music and captions", "Wide, square and vertical versions", "Two rounds of changes"] },
  { name: "30 second video", for: "Ads and teasers", price: 9000, sale: 3000, from: true, ask: "a 30 second video",
    d: "A shorter animated video for an ad, a teaser or one new feature.",
    has: ["Script", "Voiceover in one language, music and captions", "Wide, square and vertical versions", "Two rounds of changes"] },
  { name: "Training video", for: "Onboarding, safety and process", price: 25000, from: true, ask: "a training video",
    d: "One animated lesson of up to 3 minutes, built around what people must be able to do afterwards.",
    has: ["Learning goals and script", "Voiceover in one language, and captions", "A video file ready for your LMS", "Two rounds of changes"] },
  { name: "One reel", for: "Instagram, LinkedIn and Shorts", price: 3500, ask: "one reel",
    d: "A vertical reel of up to 30 seconds, made from your clips and photos or stock footage.",
    has: ["Idea and script", "Edit with text, captions and music", "Cover image", "One round of changes"] },
];

// Anything outside the prices above.
export const EXTRAS = [
  ["More length", "Anything longer than the length shown."],
  ["More languages", "A new voiceover, captions and text on screen."],
  ["Characters or 3D", "Custom characters, 3D products and 3D scenes."],
  ["Filming", "A shoot at your office, factory or event."],
  ["Quizzes and tracking", "Interactive training that reports scores to your LMS."],
  ["More changes", "Extra rounds, or a new script after you approve one."],
  ["Faster delivery", "When you need it sooner than the date we agree."],
  ["Posting and ads", "Posting to your accounts, ad set-up and ad spend."],
];

const SALE_FAQ = ["How long does the New Year price last?", `Until the end of ${SALE_UNTIL_FULL}, India time. Book a monthly plan by then and you pay the ${SALE.name} price for its first ${SALE.months} months, then the regular price. From ${REGULAR_FROM}, new orders cost the regular price.`];
const FAQ = [
  ["Why do some prices say “from”?", "That is the price for a simple version at the length shown. More scenes, more detail or a more complex style costs more. You get a fixed quote before work starts."],
  ["What counts as a round of changes?", "One set of notes from your team, sent together. We make the changes and send you a new cut."],
  ["Is tax included?", "Prices are in Indian rupees. If any tax applies, your quote shows it on its own line."],
  ["What do you need from us to give a quote?", "What the video is about, who will watch it, how long it should be and the date you need it."],
];
export const priceFaq = (on = saleOn()) => (on ? [SALE_FAQ, ...FAQ] : FAQ);
