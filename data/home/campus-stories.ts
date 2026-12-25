// "The Dispatch" campus stories, as on mastersunion.org #news (data from the v1
// branch's data/campus-stories.ts). Photos copied into public/assets/news/;
// story pages are not built here yet, so links go to mastersunion.org.

export type CampusStory = {
  tag: string;
  month: string;
  day: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  href: string;
};

const MU = "https://mastersunion.org";

export const CAMPUS_STORIES_URL = `${MU}/news-and-media`;

export const CAMPUS_STORIES: CampusStory[] = [
  {
    tag: "Career outcomes",
    month: "Dec",
    day: "01",
    year: "2026",
    title: "PGP TBM’s Class of 2026 steps into the tech economy",
    summary: "Inside PGP TBM’s 2026 placement cycle: ₹33.24 lakh average CTC and growing demand for strategy, product and founder’s office roles.",
    image: "/assets/news/placements-grads.webp",
    href: `${MU}/campus-stories/pgp-tbm-2026-technology-led-placements`,
  },
  {
    tag: "Entrepreneurship",
    month: "Jun",
    day: "02",
    year: "2026",
    title: "PlaySuper earns a place on Forbes Asia 30 Under 30",
    summary: "From campus to Forbes Asia’s 2026 list: the founders building autonomous AI for mobile game monetisation.",
    image: "/assets/news/playsuper-after.webp",
    href: `${MU}/campus-stories/playsuper-forbes-asia-30-under-30`,
  },
  {
    tag: "Entrepreneurship",
    month: "Sep",
    day: "22",
    year: "2026",
    title: "Student ventures cross ₹100 crore in capital raised",
    summary: "A new entrepreneurship report traces how building a company is becoming a first career choice across the Masters’ Union community.",
    image: "/assets/news/entrepreneurship-students.jpg",
    href: `${MU}/campus-stories/student-ventures-raise-100-crore`,
  },
  {
    tag: "Community",
    month: "Jul",
    day: "22",
    year: "2026",
    title: "HYROX: When the classroom met the race floor",
    summary: "A campus story about showing up under pressure, working as a team, and taking learning into one of India’s fastest-moving fitness communities.",
    image: "/assets/news/hyrox-campus-story.jpg",
    href: `${MU}/campus-stories/hrox-delhi-mumbai`,
  },
];

// The two stat chips beside the section heading. Both figures come from the
// stories above (the PGP TBM placement story and the student ventures story).
export type CampusHighlight = { value: string; label: [string, string]; tone: "ocean" | "spark" };

export const CAMPUS_HIGHLIGHTS: CampusHighlight[] = [
  { value: "₹33.24 L", label: ["Average CTC", "PGP TBM 2026"], tone: "ocean" },
  { value: "₹100 Cr+", label: ["Capital raised by", "student ventures"], tone: "spark" },
];
