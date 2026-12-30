import { SOCIAL } from "@/data/contact";

// MAD Company's own Instagram reels (@madcompany.in), newest first. Shown in the reels slider on /madfilms and the home page.
// Each reel has two files in /public/reels: <file>.mp4 (540x960, about 2 MB) and <file>.webp (cover, 360 wide).
// To add a reel: make both files, then add one line at the top. `ig` is the code in the reel's address,
// instagram.com/reel/<ig>/. Leave it out and the reel links to the Instagram profile instead.
export const REELS = [
  { file: "12-angoor", t: "12 angoor, 12 wishes", ig: "DhkVBuovu5b" },
  { file: "mummy-ka-call", t: "Mummy ka call", ig: "DhiZ-hIT6cY" },
  { file: "ek-call", t: "1 missed call", ig: "Dhh5wtyNgCW" },
  { file: "haridwar", t: "Haridwar ke bahane", ig: "DhhnxxkNT5i" },
  { file: "chhota-change", t: "Bas ek chhota sa change" },
  { file: "price-kya-hai", t: "Price kya hai?", ig: "Dhf-rLSiQET" },
  { file: "ek-feature", t: "50 features, 1 video", ig: "DhcfyezC_Qe" },
  { file: "ai-coaching", t: "The 9:40 PM enquiry", ig: "DhZZFT8ByL6" },
  { file: "quotation", t: "Quotation ka follow-up", ig: "DhYSqjbORsd" },
  { file: "sop-to-video", t: "SOP to training video", ig: "DhW3RbPhAxG" },
  { file: "chai-ai", t: "Chai aayi, phone baja", ig: "DhVnr-bgraP" },
  { file: "saas-sample", t: "SaaS explainer sample", ig: "DhVdnpRiKDK" },
  { file: "training-sample", t: "Training video sample", ig: "DhVElY1gxp4" },
];
export const reelUrl = (r) => (r.ig ? `https://www.instagram.com/reel/${r.ig}/` : SOCIAL.instagram);
