// Every price on /pricing lives here. Change a number once and the page, the search listing and the WhatsApp
// messages follow. Amounts are whole rupees. `from: true` shows "from", for work whose scope varies.
// Copy rules: no made-up older prices or discounts, no client results. Say nothing about GST registration;
// the page only says that any tax is shown on the quote.

export const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// Single videos. `ask` completes "Hi MAD Company, I would like a quote for ...".
export const VIDEOS = [
  { name: "60 second explainer", for: "SaaS, products and launches", price: 15000, from: true, ask: "a 60 second explainer",
    d: "An explainer, product demo or motion graphics video, animated from your brief.",
    has: ["Script and storyboard", "Voiceover in one language, music and captions", "Wide, square and vertical versions", "Two rounds of changes"] },
  { name: "30 second video", for: "Ads and teasers", price: 9000, from: true, ask: "a 30 second video",
    d: "A shorter animated video for an ad, a teaser or one new feature.",
    has: ["Script", "Voiceover in one language, music and captions", "Wide, square and vertical versions", "Two rounds of changes"] },
  { name: "Training video", for: "Onboarding, safety and process", price: 25000, from: true, ask: "a training video",
    d: "One animated lesson of up to 3 minutes, built around what people must be able to do afterwards.",
    has: ["Learning goals and script", "Voiceover in one language, and captions", "A video file ready for your LMS", "Two rounds of changes"] },
  { name: "One reel", for: "Instagram, LinkedIn and Shorts", price: 3500, ask: "one reel",
    d: "A vertical reel of up to 30 seconds, made from your clips and photos or stock footage.",
    has: ["Idea and script", "Edit with text, captions and music", "Cover image", "One round of changes"] },
];

// Monthly plans.
const EIGHT_REELS = 20000;
export const MONTHLY = [
  { name: "8 reels a month", for: "Regular posting", price: EIGHT_REELS, ask: "the 8 reels a month plan",
    d: `Two reels a week, which comes to ${rupees(EIGHT_REELS / 8)} a reel.`,
    has: ["Topics planned with you each month", "Script, edit, captions and cover", "One look across every reel", "One round of changes on each reel"] },
  { name: "12 reels and an explainer", for: "Growing teams", price: 35000, from: true, ask: "the 12 reels and an explainer plan",
    d: "Three reels a week and one new 60 second explainer every month.",
    has: ["Everything in the 8 reel plan", "One 60 second explainer a month", "Script, voiceover and music for it", "Two rounds of changes on the explainer"] },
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

export const PRICE_FAQ = [
  ["Why do some prices say “from”?", "That is the price for a simple version at the length shown. More scenes, more detail or a more complex style costs more. You get a fixed quote before work starts."],
  ["What counts as a round of changes?", "One set of notes from your team, sent together. We make the changes and send you a new cut."],
  ["Is tax included?", "Prices are in Indian rupees. If any tax applies, your quote shows it on its own line."],
  ["What do you need from us to give a quote?", "What the video is about, who will watch it, how long it should be and the date you need it."],
];
