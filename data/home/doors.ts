// "Six ways in": the programme doors section, ported from
// masters-union-website.vercel.app #doors. Photos live in public/assets/doors/.

export type DoorPhoto = { src: string; alt: string; focus: string };

export type DoorProgramme = { name: string; spec?: string };

export type Door = {
  id: string;
  tab: string;
  title: string;
  desc: string;
  photo: DoorPhoto;
  listLabel: string;
  applyUrl: string;
  programmes: DoorProgramme[];
};

export const DOORS_DEADLINE = { iso: "2027-01-01", label: "1 January 2027" };

export const DOORS_STRIP: DoorPhoto[] = [
  { src: "/assets/doors/strip-speaker.webp", alt: "A speaker in a white blazer addresses students with a microphone in front of a green living wall", focus: "50% 35%" },
  { src: "/assets/doors/strip-panel.webp", alt: "Guests seated on stage chairs during a panel session at the Masters' Union campus", focus: "62% 50%" },
  { src: "/assets/doors/strip-japan.webp", alt: "A Masters' Union cohort poses in front of a “Welcome to Japan” mural on an international immersion", focus: "50% 55%" },
  { src: "/assets/doors/strip-festival.webp", alt: "Three students in festive Indian wear celebrate with dandiya sticks at a campus festival", focus: "55% 40%" },
  { src: "/assets/doors/strip-stage.webp", alt: "Dancers perform on a lit stage at the Unmute campus event", focus: "45% 50%" },
  { src: "/assets/doors/strip-showroom.webp", alt: "Students in red immersion T-shirts listen to a guide at a product showroom", focus: "45% 50%" },
  { src: "/assets/doors/strip-lounge.webp", alt: "Four students work on laptops together on a yellow sofa in a campus lounge", focus: "55% 50%" },
];

export const DOORS: Door[] = [
  {
    id: "undergraduate",
    tab: "Undergraduate",
    title: "You're finishing school",
    desc: "Four-year programmes shaped in collaboration with leading firms across consulting, analytics, AI, and product ecosystems",
    photo: {
      src: "/assets/doors/panel-undergraduate.webp",
      alt: "A student works through handwritten sticky notes and printed charts spread across a desk",
      focus: "50% 50%",
    },
    listLabel: "Undergraduate programmes",
    applyUrl: "https://mastersunion.org/ug-applynow",
    programmes: [
      { name: "Bachelor of Business Administration (BBA)", spec: "Finance & Economics" },
      { name: "Bachelor of Business Management (BBA)", spec: "Marketing & Psychology" },
      { name: "Bachelor of Business Management (BBA)", spec: "Technology & Business Management" },
      { name: "Bachelor of Business Management (BBA)", spec: "Design & AI" },
      { name: "Bachelor of Technology (B.Tech.)", spec: "Data Science & AI" },
      { name: "Bachelor of Technology (B.Tech.)", spec: "Robotics & AI" },
      { name: "Bachelor of Technology (B.Tech.)", spec: "Computer Science & AI" },
      { name: "Bachelor of Technology (B.Tech.)", spec: "Biotechnology" },
    ],
  },
  {
    id: "postgraduate",
    tab: "Postgraduate",
    title: "You have a degree, or a few years of work",
    desc: "One year programmes designed to build specialised expertise, strategic thinking, and real-world leadership capability",
    photo: {
      src: "/assets/doors/panel-postgraduate.webp",
      alt: "A speaker in a brown blazer talks through a colour-coded risk matrix on a large screen",
      focus: "50% 50%",
    },
    listLabel: "Postgraduate programmes",
    applyUrl: "https://mastersunion.org/pgp-tbm-applynow",
    programmes: [
      { name: "MBA", spec: "Technology & Business Management" },
      { name: "MBA", spec: "Finance with CFA Pathway" },
      { name: "Post Graduate Diploma", spec: "Technology & Business Management" },
      { name: "Post Graduate Diploma", spec: "Human Resources and Organisation Strategy" },
      { name: "Post Graduate Diploma", spec: "Sports Management and Gaming" },
      { name: "Post Graduate Diploma", spec: "Sustainability & Business Management" },
      { name: "Post Graduate Diploma", spec: "Four Nations Global Business" },
      { name: "Masters in AI" },
    ],
  },
  {
    id: "executive",
    tab: "Executive",
    title: "You're mid-career and can't stop working",
    desc: "Executive programmes where classes are taught by CXOs, MDs and founders on evenings and weekends.",
    photo: {
      src: "/assets/doors/panel-executive.webp",
      alt: "Two participants work side by side on laptops in a blue-walled office",
      focus: "97% 50%",
    },
    listLabel: "Executive programmes",
    applyUrl: "https://mastersunion.org/pgp-rise-general-management-apply-now",
    programmes: [
      { name: "Post Graduate Programme", spec: "Rise General Management" },
      { name: "Post Graduate Programme", spec: "Capital Markets & Trading" },
      { name: "Post Graduate Programme", spec: "US Capital Markets & Trading" },
      { name: "Post Graduate Programme", spec: "Entrepreneurship & Business Acceleration" },
      { name: "AI-First Operator Bootcamp" },
      { name: "Bloomberg Equity Research Bootcamp" },
      { name: "D2C Brand Bootcamp" },
    ],
  },
  {
    id: "family-business",
    tab: "Family business",
    title: "You're running the family business",
    desc: "One year programme for owners and next-generation successors managing legacy and driving growth",
    photo: {
      src: "/assets/doors/panel-family-business.webp",
      alt: "Three generations of a family business in their office, awards and framed photographs on the shelves behind them",
      focus: "50% 50%",
    },
    listLabel: "Family business programmes",
    applyUrl: "https://mastersunion.org/pgp-rise-opm-apply-now",
    programmes: [
      { name: "PG Programme", spec: "Owners & Promoters Management" },
      { name: "PG Programme in Entrepreneurship & Business Acceleration" },
    ],
  },
  {
    id: "immersions",
    tab: "Immersions",
    title: "You have a few weeks, not a few years",
    desc: "Immersions and fellowships designed for direct industry engagement over a span of a few weeks",
    photo: {
      src: "/assets/doors/panel-immersions.webp",
      alt: "Three students talk with a workshop owner in a storeroom lined with shelves of brass figurines",
      focus: "50% 30%",
    },
    listLabel: "Immersions programmes",
    applyUrl: "https://mastersunion.org/bharat-summer-fellowship-immersion-driven-programme-apply-now",
    programmes: [
      { name: "PGP Bharat" },
      { name: "Bharat Summer Fellowship" },
    ],
  },
  {
    id: "coaching",
    tab: "1:1 executive coaching",
    title: "You want to be coached, not taught",
    desc: "One-to-one coaching for senior leaders, alongside the work they already do.",
    photo: {
      src: "/assets/doors/panel-coaching.webp",
      alt: "A coach presents to a seated audience in front of a slide on measuring learning at work",
      focus: "50% 50%",
    },
    listLabel: "1:1 executive coaching programmes",
    applyUrl: "https://coach.mastersunion.org/",
    programmes: [
      { name: "Coaching in Executive Presence & Public Speaking" },
    ],
  },
];
