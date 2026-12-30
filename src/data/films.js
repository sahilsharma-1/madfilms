// Hand-picked films from MAD's Vimeo. `id` is the Vimeo id; the poster lives at /public/films/<id>.webp.
// To add one: add a line here and save a 1280x720 poster with the same id.
// `cut` picks the slider on /madfilms: "motion" shows under Our work, "edit" under Film and edit.
export const FILMS = [
  { id: "1210987416", cut: "motion", title: "Athletics Championships, New Delhi 2025", kind: "Event motion", len: "0:16" },
  { id: "1215370497", cut: "motion", title: "Nestlé Talent Attraction", kind: "Motion film", len: "1:02" },
  { id: "1215376081", cut: "motion", title: "Nestlé Connected Planning", kind: "Teaser", len: "0:41" },
  { id: "1171502135", cut: "edit", title: "mCURA", kind: "Healthcare teaser", len: "1:20" },
  { id: "1171502032", cut: "edit", title: "Foodverse Exhibition", kind: "Event film", len: "1:02" },
  { id: "1171501911", cut: "edit", title: "Secret Consultation", kind: "Promo", len: "0:39" },
  { id: "1171501845", cut: "edit", title: "MediLounge", kind: "Advert", len: "0:40" },
  { id: "1210863131", cut: "motion", title: "Talent Attraction Dashboard", kind: "Product teaser", len: "0:45" },
  { id: "750621517", cut: "motion", title: "Console", kind: "Isometric explainer", len: "0:36" },
];
export const poster = (id) => `/films/${id}.webp`;
export const player = (id) => `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`;
