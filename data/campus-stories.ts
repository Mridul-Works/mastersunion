export type CampusStory = {
  slug: string;
  path: string;
  tag: string;
  date: string;
  month: string;
  day: string;
  year: string;
  title: string;
  deck: string;
  summary: string;
  readTime: string;
  image: string;
};

const placementsGradsImg = "/__l5e/assets-v1/a2712026-32f4-43ad-8220-a8f7023cdb06/placements-grads.webp";
const hyroxCampusStoryImg = "/__l5e/assets-v1/5c6439a2-c8c8-47c8-a936-09e358c2bcf5/hyrox-campus-story.jpg";
const entrepreneurshipStudentsImg = "/__l5e/assets-v1/36685338-cac0-453f-a9b0-fbdaa9730847/entrepreneurship-students.jpg";
const playsuperAfterImg = "/__l5e/assets-v1/12a01dd5-ed20-4934-b5ae-7fc0d237ed1b/playsuper-after.webp";

export const campusStories: CampusStory[] = [
  {
    slug: `pgp-tbm-2026-technology-led-placements`,
    path: `/campus-stories/pgp-tbm-2026-technology-led-placements`,
    tag: `Career outcomes`,
    date: `1 December 2026`,
    month: `Dec`,
    day: `01`,
    year: `2026`,
    title: `PGP TBM’s Class of 2026 steps into the tech economy`,
    deck: `ETEducation reports on the PGP TBM graduating cohort of 2026: technology-led hiring, strategic career transitions and a highest CTC of ₹2.21 crore.`,
    summary: `Inside PGP TBM’s 2026 placement cycle: ₹33.24 lakh average CTC and growing demand for strategy, product and founder’s office roles.`,
    readTime: `3 min read`,
    image: placementsGradsImg,
  },
  {
    slug: `playsuper-forbes-asia-30-under-30`,
    path: `/campus-stories/playsuper-forbes-asia-30-under-30`,
    tag: `Entrepreneurship`,
    date: `2 June 2026`,
    month: `Jun`,
    day: `02`,
    year: `2026`,
    title: `PlaySuper earns a place on Forbes Asia 30 Under 30`,
    deck: `Founded by Masters’ Union alumni, PlaySuper is using agentic AI to rethink how mobile games engage players and earn revenue.`,
    summary: `From campus to Forbes Asia’s 2026 list: the founders building autonomous AI for mobile game monetisation.`,
    readTime: `3 min read`,
    image: playsuperAfterImg,
  },
  {
    slug: `student-ventures-raise-100-crore`,
    path: `/campus-stories/student-ventures-raise-100-crore`,
    tag: `Entrepreneurship`,
    date: `22 September 2026`,
    month: `Sep`,
    day: `22`,
    year: `2026`,
    title: `Student ventures cross ₹100 crore in capital raised`,
    deck: `More than 50 student and alumni ventures have collectively raised over ₹100 crore, as 22% of the 2026 cohort chooses entrepreneurship over placements.`,
    summary: `A new entrepreneurship report traces how building a company is becoming a first career choice across the Masters’ Union community.`,
    readTime: `5 min read`,
    image: entrepreneurshipStudentsImg,
  },
  {
    slug: `hrox-delhi-mumbai`,
    path: `/campus-stories/hrox-delhi-mumbai`,
    tag: `Community`,
    date: `22 July 2026`,
    month: `Jul`,
    day: `22`,
    year: `2026`,
    title: `HYROX: When the classroom met the race floor`,
    deck: `Masters’ Union joins HYROX Delhi and Mumbai as title sponsor, bringing students, builders, and urban fitness communities into the same arena.`,
    summary: `A campus story about showing up under pressure, working as a team, and taking learning into one of India’s fastest-moving fitness communities.`,
    readTime: `4 min read`,
    image: hyroxCampusStoryImg,
  },
];
