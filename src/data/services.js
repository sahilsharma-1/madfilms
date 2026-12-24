// The four MAD Films services. Each one has its own page at /madfilms/<slug>.
// Copy rules: describe what MAD can make; no clients, results, prices or reviews that the owner hasn't given.
// `samples` are Vimeo ids from src/data/films.js that genuinely fit the service. Leave the list empty
// until a real sample exists; the page then shows no player. `youtube` lists videos from MAD's YouTube channel
// (see YOUTUBE in src/data/contact.js) that fit the service, played with the same click-to-load player.
export const SERVICES = [
  {
    slug: "saas-explainer-videos",
    name: "SaaS explainer videos",
    short: "SaaS explainers",
    for: "Product demos and launches",
    title: "SaaS Explainer Video Production",
    description: "SaaS explainer videos and product demo animation from MAD Films: script, storyboard, voiceover and interface animation in 60 to 90 seconds.",
    h1: ["SaaS explainer", "videos"],
    lead: "Show what your product does, and why it matters, in 60 to 90 seconds. For your homepage, sales calls, launches and onboarding emails.",
    photo: "meeting",
    good: ["Homepage and landing page explainers", "Product demo and feature launch videos", "Onboarding and how-to walkthroughs", "Short cuts for LinkedIn and ads"],
    gets: ["Script and storyboard", "Voiceover and music", "Interface and motion animation", "16:9, square and vertical versions"],
    also: "Product teasers, feature updates and interface walkthroughs.",
    samples: ["750621517", "1210863131"],
    youtube: [
      { yt: "2-Da3GDpabI", title: "Okaylane: one-tap approvals", kind: "Sample explainer by MAD Company", len: "0:38", tall: true, poster: "/samples/saas-sample-01.webp" },
      { yt: "xzntDKWTqJs", title: "mCURA for doctors", kind: "Product short", len: "YouTube", tall: true },
    ],
    note: "Okaylane is a made-up app. MAD Company made this sample to show the style; no client is involved.",
    faq: [
      ["How long should a SaaS explainer be?", "Most homepage explainers work best at 60 to 90 seconds. Feature and onboarding videos can be shorter, or a longer walkthrough split into chapters."],
      ["Do you need access to our product?", "A screen recording or design files are enough to start. We rebuild the interface in motion so it stays sharp and on brand."],
      ["What do we need to give you?", "Who the video is for, what they should do after watching, and your brand files. We write the script with you from there."],
    ],
  },
  {
    slug: "training-videos",
    name: "Training videos",
    short: "Training videos",
    for: "Onboarding and HR",
    title: "Corporate Training Video Production",
    description: "Corporate training videos from MAD Films: onboarding, compliance, safety and process training, including interactive training modules for your LMS.",
    h1: ["Corporate training", "videos"],
    lead: "Onboarding, compliance, safety and process training as short modules people actually finish, built around what learners must be able to do afterwards.",
    photo: "session",
    good: ["Employee onboarding and induction", "Compliance and policy training", "Safety training and SOPs", "Product and process training"],
    gets: ["Learning goals and script", "Chapters of 2 to 5 minutes", "Captions on every video", "Files ready for your LMS"],
    also: "We can also make interactive training videos, with questions and choices between chapters, and language versions on request.",
    samples: [],
    youtube: [
      { yt: "_ewrzyVyaSk", title: "Can you spot the fake email?", kind: "Sample training lesson by MAD Company", len: "0:35", tall: true, poster: "/samples/training-sample-01.webp" },
    ],
    note: "A sample lesson MAD Company made to show the style. The company, emails and people in it are made up.",
    faq: [
      ["Can training videos be interactive?", "Yes. We can add questions, choices and checkpoints between chapters, and export for most learning platforms. Tell us which LMS you use."],
      ["Animated or filmed?", "Animation suits policies, processes and anything hard to film. Filming suits people skills and real workplaces. Many modules mix both."],
      ["Can you make versions in other languages?", "Yes. We plan the script and on-screen text so voiceover and captions can be swapped for each language."],
    ],
  },
  {
    slug: "corporate-films",
    name: "Corporate films",
    short: "Corporate films",
    for: "Brand, culture, factory and industrial",
    title: "Corporate Film and Industrial Video Production",
    description: "Corporate films from MAD Films: brand and culture films, employer branding, event films, and factory and industrial videos such as plant tours and process films.",
    h1: ["Corporate", "films"],
    lead: "Brand, culture and event films, plus factory and industrial videos: plant tours, process films and safety inductions your teams can follow.",
    photo: "factory",
    good: ["Brand and company films", "Employer branding and culture", "Event and conference films", "Factory, plant and industrial videos"],
    gets: ["Concept and script", "Filming on site, animation or both", "Edit, colour and sound", "Long version plus social cuts"],
    also: "Factory and industrial work covers plant tours, process and machine walkthroughs, and safety inductions.",
    samples: ["1215370497", "1171502032"],
    faq: [
      ["Do you film on location?", "Yes, or we build the film from animation and existing footage when filming isn't practical. Many projects mix both."],
      ["Can you film inside a factory?", "Yes. We plan the shoot around your safety rules and production schedule, and can add animation for parts of a process that can't be filmed."],
      ["What length works best?", "A company film usually runs 1 to 3 minutes, with 15 to 30 second cuts for social and events."],
    ],
  },
  {
    slug: "motion-graphics",
    name: "Motion graphics",
    short: "Motion graphics",
    for: "Infographics, data and brand motion",
    title: "Motion Graphics and Infographic Video Production",
    description: "Motion graphics from MAD Films: infographic and data videos, logo animation, titles and brand motion for reports, events and social.",
    h1: ["Motion graphics", "and infographics"],
    lead: "Reports, results and ideas turned into motion people remember: infographic and data videos, logo animation, titles and brand motion.",
    photo: "shoot",
    good: ["Infographic and data videos", "Annual reports and town halls", "Logo animation and titles", "Event openers and social motion"],
    gets: ["Script and style frames", "Charts and diagrams in motion", "Your brand colours and type", "Versions for screens and social"],
    also: "Infographic videos are easy to update next quarter, since the charts are built from your data.",
    samples: ["1210987416", "1215376081"],
    faq: [
      ["What is an infographic video?", "A short animated film that explains numbers, a process or a report with charts, icons and text in motion, usually with a voiceover."],
      ["Can you work from our report or deck?", "Yes. Send the report or slides and we turn the key points into a script and storyboard first."],
      ["Do you make logo animations?", "Yes, from a simple logo reveal to a full set of titles and transitions for your videos."],
    ],
  },
];

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
