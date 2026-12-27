// "Career outcomes", content from mastersunion.org #career. Figures are for PG
// TBM's graduating cohort of 2026 only (PG TBM Placement Report 2026). Photos
// and recruiter logos are copied into public/assets/career/.

const MU = "https://mastersunion.org";

export const PLACEMENT_REPORT_URL = `${MU}/__l5e/assets-v1/ec5255be-707a-499a-8ea8-65c9631f6359/pg-tbm-placement-2026.pdf`;

/** `unit` (LPA, Cr) is set smaller under the figure so the figure fits its chip. */
export type PlacementStat = { value: string; unit?: string; label: string; tone: "ocean" | "energy" | "spark" };

export const PLACEMENT_STATS: PlacementStat[] = [
  { value: "₹2.21", unit: "Cr", label: "Highest CTC", tone: "ocean" },
  { value: "₹33.24", unit: "LPA", label: "Average CTC", tone: "energy" },
  { value: "₹29.57", unit: "LPA", label: "Domestic average CTC", tone: "spark" },
  { value: "₹95.4", unit: "LPA", label: "International onsite average CTC", tone: "spark" },
  { value: "24", label: "International offers", tone: "ocean" },
  { value: "116", label: "Recruiting organisations", tone: "energy" },
];

export const PLACEMENT_LOCATIONS = 12;

/** "Recruiting organisations" in the placement report; also one of PLACEMENT_STATS. */
export const RECRUITER_COUNT = 116;

export type CareerAlum = { name: string; role: string; company: string; photo: string };

export const CAREER_ALUMNI: CareerAlum[] = [
  { name: "Daniel Nath", role: "Strategy Lead", company: "Google", photo: "/assets/career/daniel-nath.webp" },
  { name: "Jeneesha Singh", role: "Consultant", company: "Bain & Company", photo: "/assets/career/jeneesha-singh.webp" },
  { name: "Deepankar Mathur", role: "Founder's Office", company: "Zerodha", photo: "/assets/career/deepanker-mathur.webp" },
  { name: "Vibhor Agarwal", role: "Founder's Office", company: "Hike", photo: "/assets/career/vibhor-agarwal.webp" },
  { name: "Mehul Soni", role: "Quantitative Trader", company: "Avirom Capital", photo: "/assets/career/mehul-soni.webp" },
  { name: "Anurag Bansal", role: "Founder's Office", company: "Zerodha", photo: "/assets/career/anurag-bansal.webp" },
];

export const CAREER_FILM = {
  youtubeId: "uiNTwDixAts",
  /* Pratham Mittal with Abhishek Kaul, guest of the podcast; decorative on the card. */
  still: "/assets/career/career-outcomes-founders.webp",
};

/** `height` is the logo's display height in px on the live site (they are drawn at different scales). */
export type RecruiterLogo = { name: string; src: string; height: number };

export const RECRUITER_LOGOS: RecruiterLogo[] = [
  { name: "McKinsey", src: "/assets/career/logos/mckinsey.png", height: 16.8 },
  { name: "Bain", src: "/assets/career/logos/bain.png", height: 28.0 },
  { name: "BCG", src: "/assets/career/logos/bcg.png", height: 28.0 },
  { name: "Accenture", src: "/assets/career/logos/accenture.png", height: 28.0 },
  { name: "Google", src: "/assets/career/logos/google.png", height: 16.8 },
  { name: "Meta", src: "/assets/career/logos/meta.png", height: 44.8 },
  { name: "Microsoft", src: "/assets/career/logos/microsoft.png", height: 44.8 },
  { name: "Youtube", src: "/assets/career/logos/youtube.png", height: 16.8 },
  { name: "Flipkart", src: "/assets/career/logos/flipkart.png", height: 16.8 },
  { name: "Zomato", src: "/assets/career/logos/zomato.png", height: 28.0 },
  { name: "Zepto", src: "/assets/career/logos/zepto.png", height: 16.8 },
  { name: "Unacademy", src: "/assets/career/logos/unacademy.png", height: 28.0 },
  { name: "ICICI", src: "/assets/career/logos/icici.png", height: 28.0 },
  { name: "HSBC", src: "/assets/career/logos/hsbc.png", height: 28.0 },
  { name: "CITI", src: "/assets/career/logos/citi.png", height: 28.0 },
  { name: "AmericanExpress", src: "/assets/career/logos/americanexpress.png", height: 28.0 },
  { name: "GoodCapital", src: "/assets/career/logos/goodcapital.png", height: 28.0 },
  { name: "Waterbridge", src: "/assets/career/logos/waterbridge.png", height: 28.0 },
  { name: "Antler", src: "/assets/career/logos/antler.png", height: 16.8 },
  { name: "StrideVentures", src: "/assets/career/logos/strideventures.png", height: 16.8 },
  { name: "Kapture", src: "/assets/career/logos/kapture.png", height: 28.0 },
  { name: "Twyn", src: "/assets/career/logos/twyn.png", height: 28.0 },
  { name: "Webengage", src: "/assets/career/logos/webengage.png", height: 16.8 },
  { name: "Zycus", src: "/assets/career/logos/zycus.png", height: 28.0 },
  { name: "PWC", src: "/assets/career/logos/pwc.png", height: 28.0 },
  { name: "Servicenow", src: "/assets/career/logos/servicenow.png", height: 11.8 },
  { name: "PhysicsWallah", src: "/assets/career/logos/physicswallah.png", height: 16.8 },
  { name: "IPV", src: "/assets/career/logos/ipv.png", height: 11.8 },
];
