// Service cards and the full list of video types. Edit copy here, not in the components.
export const COMPANY_SERVICES = [
  { icon: "Bot", title: "AI Agents", line: "Custom agents for sales, support, HR, finance and operations.", img: "/media/8.jpg", href: "/agents" },
  { icon: "Workflow", title: "Automation", line: "Workflows that take repetitive work off your team.", img: "/media/7.jpg", href: "/studio/automate" },
  { icon: "AppWindow", title: "Software & SaaS", line: "Internal tools and products built around your business.", img: "/media/17.jpg", href: "/#packages" },
  { icon: "ChartNoAxesCombined", title: "Data & Intelligence", line: "Your records joined up, so reporting runs on one picture.", img: "/images/agents/agent-19-reporting-insights.jpg", href: "/#custom" },
  { icon: "Clapperboard", title: "Film & Video", line: "Brand films, ads, UGC, motion, 3D and AI video.", img: "/media/12.jpg", href: "/studio/madfilms" },
  { icon: "Glasses", title: "AR, VR & 3D", line: "Product try-ons, virtual tours and immersive launches.", img: "/films/xr.webp", href: "/studio/reality" },
];

export const VIDEO_SERVICES = [
  { id: "social", icon: "Smartphone", title: "UGC & Social Ads", line: "Scroll-stopping content for modern brands.", img: "/media/11.jpg",
    types: ["UGC videos", "Reels and Shorts", "Paid social ads", "Creator-style reviews", "Hook and ad variations", "Unboxing videos", "Campaign cutdowns"] },
  { id: "motion", icon: "Box", title: "3D, Motion & CGI", line: "Product visuals and animation no camera can shoot.", img: "/films/hills.webp",
    types: ["3D product animation", "CGI ads", "Logo animation", "Motion graphics", "Kinetic typography", "Title sequences", "Visual effects"] },
  { id: "explainers", icon: "AppWindow", title: "SaaS & Explainers", line: "Complex ideas made simple in a minute or two.", img: "/films/saas.webp",
    types: ["2D explainers", "App and SaaS demos", "Isometric explainers", "Whiteboard videos", "Data and infographic videos", "Onboarding videos", "Tutorials"] },
  { id: "corporate", icon: "Users", title: "Corporate & Brand Films", line: "Company stories that build trust.", img: "/media/13.jpg",
    types: ["Brand films", "Company profiles", "Employer branding", "Leadership interviews", "Customer testimonials", "Internal communication", "Video podcasts"] },
  { id: "product", icon: "Package", title: "Product & Launch Videos", line: "Show what makes your product worth buying.", img: "/media/14.jpg",
    types: ["Product films", "TV and digital commercials", "Launch teasers", "E-commerce videos", "Healthcare videos", "Property videos", "How-to-use videos"] },
  { id: "ai", icon: "Sparkles", title: "AI Video, Events & Learning", line: "Fast AI production, live events and training.", img: "/films/human.webp",
    types: ["AI-generated films", "AI avatar presenters", "Multi-language versions", "Event films", "Stage and LED visuals", "Training and e-learning", "360 and VR video"] },
];

export const AUTOMATE = {
  services: [
    { icon: "Target", title: "Lead Generation & Outreach", line: "Lead research, scoring and personalised first messages, with replies synced to your CRM.", img: "/images/agents/agent-02-lead-response.jpg" },
    { icon: "Headphones", title: "Voice & Chat Agents", line: "Agents that answer calls, book appointments and qualify leads around the clock.", img: "/images/agents/agent-07-ai-receptionist.jpg" },
    { icon: "Workflow", title: "Back-Office Workflows", line: "Invoicing, reporting and reconciliation without the manual data entry.", img: "/images/agents/agent-12-document-chase.jpg" },
    { icon: "TrendingUp", title: "CRM & Sales Operations", line: "Pipeline sync, deal alerts and dashboards that match what is really happening.", img: "/images/agents/agent-15-sales-research.jpg" },
    { icon: "Video", title: "AI Video & Publishing", line: "Avatar videos scripted, produced and scheduled across your channels.", img: "/media/11.jpg" },
    { icon: "RefreshCw", title: "Content Repurposing", line: "One article or video turned into a week of posts that still sound like you.", img: "/media/6.jpg" },
  ],
  fits: [
    ["Real estate and local services", "Missed-call replies, instant lead follow-up and appointment reminders."],
    ["E-commerce", "Abandoned-cart recovery, review requests and restock alerts around every order."],
    ["B2B SaaS and agencies", "Demo bookings, onboarding sequences and churn alerts in your CRM."],
    ["Coaches and creators", "Regular content and message replies that capture leads while you work."],
    ["Healthcare and professional services", "Intake forms, confirmations and follow-ups without extra front-desk load."],
  ],
  steps: [
    ["Audit and map", "We map the repetitive tasks in your team and flag which are worth automating first."],
    ["Build the workflow", "We build in n8n, Zapier or Make against your real tools."],
    ["Connect and test", "Every integration is tested before it touches a customer or a lead."],
    ["Launch and monitor", "We watch the first weeks closely, tune it, then hand over a system you can see inside."],
  ],
  tools: ["n8n", "Zapier", "Make", "OpenAI", "Claude", "Vapi", "HeyGen", "Apollo", "HubSpot", "Airtable"],
  faqs: [
    ["Do I need to already use n8n or Zapier?", "No. Most of what we build runs on n8n, but we use Zapier or Make if your team already knows them."],
    ["What happens if an integration breaks?", "Every workflow ships with error alerts and retries, so you hear about a failed run early."],
    ["Is our customer data safe?", "Connections use your own accounts and API keys, not ours. Nothing is stored longer than the workflow needs it."],
    ["How fast can an automation go live?", "A single workflow usually ships in one to two weeks. Larger builds take longer, and you see the plan and timeline first."],
    ["Do you build custom AI agents, or connect existing tools?", "Both. Sometimes the right answer is linking two tools. Sometimes it is an agent making decisions in the middle."],
    ["What if we already have automations that are half-broken?", "We audit what is running before building anything new. Often the fix is smaller and cheaper than starting over."],
  ],
};

export const REALITY = {
  services: [
    { icon: "Scan", title: "WebAR Experiences", line: "Try-ons and interactive scenes that open in a phone browser. No app needed.", img: "/images/industries/retail.jpg" },
    { icon: "RotateCw", title: "360° Virtual Tours", line: "Walkthroughs for property, events and showrooms.", img: "/images/industries/real-estate.jpg" },
    { icon: "Box", title: "3D Product Configurators", line: "Customers rotate, customise and explore a product before they buy.", img: "/films/hills.webp" },
    { icon: "Glasses", title: "VR Walkthroughs", line: "Headset-ready spaces for showrooms, training and events.", img: "/films/xr.webp" },
    { icon: "Sparkles", title: "AR Lenses", line: "Branded camera effects for Snapchat and TikTok.", img: "/films/spatial.webp" },
    { icon: "Layers", title: "Brand Activations", line: "Installations that blend a physical space with digital layers.", img: "/films/1171502032.webp" },
  ],
  fits: [
    ["Retail try-on", "See a product on you, or in your space, before you buy."],
    ["Property tours", "Walk a property from anywhere, at any hour."],
    ["Events", "Installations and lenses that visitors want to share."],
    ["Product launches", "Explore every colour and detail before release."],
    ["Training", "Practise a real scenario in VR before doing it for real."],
  ],
  steps: [
    ["Discovery and concept", "We match your goal to the simplest technology that delivers it."],
    ["Design and 3D assets", "The MAD Films team builds the models, spaces and animation."],
    ["Build and test", "We test on real phones and headsets before launch."],
    ["Launch and improve", "We watch how people use it, then refine."],
  ],
  tools: ["WebXR", "Unity", "Blender", "Cinema 4D", "model-viewer", "ARKit", "ARCore", "Lens Studio"],
};
