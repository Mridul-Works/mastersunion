// "Entrepreneurship", content from mastersunion.org #entrepreneurship. The
// report and film URLs come from branch v1.3 (the live page opens them from
// buttons). Photos and logos are copied into public/assets/entrepreneurship/.

const MU = "https://mastersunion.org";

export const VENTURES_LINK = "https://ventures.mastersunion.org/";

export const VENTURES_REPORT_URL = "https://files.mastersunion.link/Report/Entrepreneurship_Report.pdf";

export const ALL_VENTURES_URL = `${MU}/student-entrepreneurship`;

export const VENTURES_FILM = {
  video: `${MU}/__l5e/assets-v1/28d6ef2b-f565-4969-9569-b3d84a6deb5a/ventures-film.mp4`,
  still: "/assets/entrepreneurship/entrepreneurship-students.webp",
  stillAlt: "Masters' Union students reviewing printed design work around a studio table",
};

export type Venture = {
  kind: "venture";
  name: string;
  /** Funding stage or grant, shown as a tag on the photo. */
  stage: string;
  sector: string;
  /** Money raised or revenue, as the live board words it. */
  figure: string;
  photo: string;
  logo: string;
};

/** `unit` (Cr+) is set smaller under the figure so the figure fits its tile. */
export type VentureStat = {
  kind: "stat";
  kicker: string;
  value: string;
  unit?: string;
  label: string;
  tone: "ocean" | "energy" | "spark";
  /** Spans two columns in the four-column board (768px to 1023px) so its rows come out even. */
  wide?: boolean;
};

/** The funding board in the live site's order: venture cards with a stat tile after every two. */
export const VENTURE_BOARD: (Venture | VentureStat)[] = [
  { kind: "venture", name: "Eight.Network", stage: "Venture-backed", sector: "Audio streaming", figure: "$3.1M", photo: "/assets/entrepreneurship/founders/eight-network.jpg", logo: "/assets/entrepreneurship/logos/eight-network.png" },
  { kind: "venture", name: "PlaySuper", stage: "Seed · 4 rounds", sector: "Gaming commerce", figure: "$1.69M", photo: "/assets/entrepreneurship/founders/playsuper.webp", logo: "/assets/entrepreneurship/logos/playsuper.png" },
  { kind: "stat", kicker: "MU Ventures", value: "30+", label: "Startups founded by students, 2021-25", tone: "ocean", wide: true },
  { kind: "venture", name: "Bullspree", stage: "Seed · 2 rounds", sector: "Sports gaming", figure: "$1.5M", photo: "/assets/entrepreneurship/founders/bullspree.webp", logo: "/assets/entrepreneurship/logos/bullspree.png" },
  { kind: "venture", name: "MemoTag", stage: "Early stage", sector: "Dementia care wearables", figure: "~₹2.5 Cr", photo: "/assets/entrepreneurship/founders/memotag.webp", logo: "/assets/entrepreneurship/logos/memotag.webp" },
  { kind: "stat", kicker: "Capital raised", value: "₹85", unit: "Cr+", label: "Raised by alumni in seed & pre-seed rounds", tone: "energy" },
  { kind: "venture", name: "Meta Fashion", stage: "Pre-seed", sector: "Fashion tech", figure: "~$400K", photo: "/assets/entrepreneurship/founders/meta-fashion.webp", logo: "/assets/entrepreneurship/logos/meta-fashion.webp" },
  { kind: "venture", name: "Hive School", stage: "Grant + revenue", sector: "EdTech · sales school", figure: "₹2 Cr run rate", photo: "/assets/entrepreneurship/founders/hive-school.webp", logo: "/assets/entrepreneurship/logos/hive-school.png" },
  { kind: "stat", kicker: "Campus fund", value: "$10M", label: "In-house fund deployed via MU Ventures", tone: "spark" },
  { kind: "venture", name: "Lexi's", stage: "Student-founded", sector: "cloud kitchen", figure: "₹1 Cr+ ARR", photo: "/assets/entrepreneurship/founders/lexis.webp", logo: "/assets/entrepreneurship/logos/lexis.png" },
  { kind: "venture", name: "Seeds AI", stage: "Pre-seed", sector: "Applied AI", figure: "Undisclosed", photo: "/assets/entrepreneurship/founders/seeds-ai.webp", logo: "/assets/entrepreneurship/logos/seeds-ai.png" },
  { kind: "stat", kicker: "Mentor bench", value: "40+", label: "Founder mentors: unicorn & YC operators", tone: "ocean", wide: true },
  { kind: "venture", name: "Woody's Pizzeria", stage: "₹6L grant", sector: "F&B · QSR", figure: "₹40L ARR", photo: "/assets/entrepreneurship/founders/woodys-pizzeria.webp", logo: "/assets/entrepreneurship/logos/woodys-pizzeria.png" },
  { kind: "stat", kicker: "On air", value: "6", label: "Ventures featured on Shark Tank India", tone: "energy" },
];

export type VentureLogo = { name: string; src: string };

/** The wall of student-venture logos under the board (consumer brands). */
export const VENTURE_LOGOS: VentureLogo[] = [
  { name: "BlueBrew", src: "/assets/entrepreneurship/logos/bluebrew.webp" },
  { name: "EatAtlas", src: "/assets/entrepreneurship/logos/eatatlas.png" },
  { name: "Flourish Foods", src: "/assets/entrepreneurship/logos/flourish-foods.png" },
  { name: "Moms", src: "/assets/entrepreneurship/logos/moms.png" },
  { name: "Woody's Pizzeria", src: "/assets/entrepreneurship/logos/woodys-pizzeria.png" },
  { name: "Beyond Veda", src: "/assets/entrepreneurship/logos/beyond-veda.png" },
  { name: "Saaha", src: "/assets/entrepreneurship/logos/saaha.png" },
  { name: "Just My Roots", src: "/assets/entrepreneurship/logos/just-my-roots.png" },
  { name: "Banaroma", src: "/assets/entrepreneurship/logos/banaroma.webp" },
  { name: "Vinyasa", src: "/assets/entrepreneurship/logos/vinyasa.png" },
  { name: "Bambaii", src: "/assets/entrepreneurship/logos/bambaii.png" },
  { name: "Kaze", src: "/assets/entrepreneurship/logos/kaze.png" },
  { name: "Lexi's", src: "/assets/entrepreneurship/logos/lexis.png" },
  { name: "Monarque", src: "/assets/entrepreneurship/logos/monarque.png" },
  { name: "Nivara", src: "/assets/entrepreneurship/logos/nivara.png" },
  { name: "FNOR", src: "/assets/entrepreneurship/logos/fnor.png" },
];

/** `height` is the logo's display height in px on the live site. */
export type SharkTankLogo = VentureLogo & { height: number };

export const SHARK_TANK_COUNT = 6;

export const SHARK_TANK_LOGOS: SharkTankLogo[] = [
  { name: "Nexera Health", src: "/assets/entrepreneurship/logos/nexera-health.webp", height: 28 },
  { name: "HookD", src: "/assets/entrepreneurship/logos/hookd.png", height: 28 },
  { name: "Meta Fashion", src: "/assets/entrepreneurship/logos/meta-fashion.webp", height: 44.8 },
  { name: "Bullspree", src: "/assets/entrepreneurship/logos/bullspree-shark-tank.png", height: 28 },
  { name: "Hive School", src: "/assets/entrepreneurship/logos/hive-school-shark-tank.png", height: 28 },
  { name: "MemoTag", src: "/assets/entrepreneurship/logos/memotag.webp", height: 28 },
];
