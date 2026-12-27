// "Academic Partnerships", content from mastersunion.org #partnerships (copy,
// stats, the immersion link and the 28 partner logos). The academic / corporate
// split follows the live site's logo groups. Logos are copied into
// public/assets/partnerships/.

export const PARTNERSHIPS_LEDE =
  "Credit-bearing immersions at Imperial, SMU and CUHK, with certificates issued by the host institution, not a tour with photographs. Alongside academics, we partner deeply with India's most iconic companies to bring real boardrooms, factories and trading floors into the classroom.";

export const PARTNERSHIPS_LINK = { label: "Immersion programmes", href: "https://mastersunion.org/immersions" };

/** `unit` (wks) is set smaller under the figure so the figure fits its chip. */
export type PartnershipStat = { value: string; unit?: string; label: string; tone: "ocean" | "energy" | "spark" };

export const PARTNERSHIP_STATS: PartnershipStat[] = [
  { value: "13", label: "Partner schools", tone: "ocean" },
  { value: "9", label: "Countries", tone: "energy" },
  { value: "4", unit: "wks", label: "Avg. immersion", tone: "spark" },
];

export type PartnerKind = "academic" | "corporate";

export type PartnerLogo = { name: string; kind: PartnerKind; src: string };

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "WBS", kind: "academic", src: "/assets/partnerships/wbs.png" },
  { name: "ESCP", kind: "academic", src: "/assets/partnerships/escp.png" },
  { name: "SDA Bocconi", kind: "academic", src: "/assets/partnerships/sda-bocconi.webp" },
  { name: "Nanyang Business School", kind: "academic", src: "/assets/partnerships/nbs.webp" },
  { name: "Babson College", kind: "academic", src: "/assets/partnerships/babson.png" },
  { name: "Ivey Business School", kind: "academic", src: "/assets/partnerships/ivey.webp" },
  { name: "Foster School of Business", kind: "academic", src: "/assets/partnerships/foster.png" },
  { name: "Illinois Tech", kind: "academic", src: "/assets/partnerships/illinois-tech.png" },
  { name: "UC Berkeley", kind: "academic", src: "/assets/partnerships/uc.png" },
  { name: "SMU", kind: "academic", src: "/assets/partnerships/smu.png" },
  { name: "Griffith University", kind: "academic", src: "/assets/partnerships/griffith.png" },
  { name: "Porsche", kind: "corporate", src: "/assets/partnerships/porsche.png" },
  { name: "Philips", kind: "corporate", src: "/assets/partnerships/philips.png" },
  { name: "Heineken", kind: "corporate", src: "/assets/partnerships/heineken.png" },
  { name: "Rabobank", kind: "corporate", src: "/assets/partnerships/rabobank.png" },
  { name: "Rakuten", kind: "corporate", src: "/assets/partnerships/rakuten.png" },
  { name: "Agoda", kind: "corporate", src: "/assets/partnerships/agoda.png" },
  { name: "Nissan", kind: "corporate", src: "/assets/partnerships/nissan.png" },
  { name: "Station F", kind: "corporate", src: "/assets/partnerships/station-f.png" },
  { name: "United Nations", kind: "corporate", src: "/assets/partnerships/united-nations.png" },
  { name: "Godrej", kind: "corporate", src: "/assets/partnerships/godrej.webp" },
  { name: "ITC", kind: "corporate", src: "/assets/partnerships/itc.png" },
  { name: "Infosys", kind: "corporate", src: "/assets/partnerships/infosys.png" },
  { name: "Zepto", kind: "corporate", src: "/assets/partnerships/zepto.png" },
  { name: "CRED", kind: "corporate", src: "/assets/partnerships/cred.webp" },
  { name: "Amul", kind: "corporate", src: "/assets/partnerships/amul.png" },
  { name: "NSE", kind: "corporate", src: "/assets/partnerships/nse.png" },
  { name: "Lenskart", kind: "corporate", src: "/assets/partnerships/lenskart.png" },
];
