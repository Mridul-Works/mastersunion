// "Student Life" (#student-life) and the "A Tuesday on campus" teaser, content
// from mastersunion.org. Only the first slide is in the live page's server
// HTML; slides two and three come from branch v1.3 (components/home/StudentLife.tsx).
// Live em dashes are rewritten as commas, colons or parentheses. Photos are
// copied into public/assets/student-life/.

const MU = "https://mastersunion.org";

export const STUDENT_LIFE_URL = `${MU}/experience-mastersunion`;

export type StudentLifeSlide = {
  id: string;
  number: string;
  label: string;
  place: string;
  title: string;
  titleAccent: string;
  tagline: string;
  body: string;
  facts: string[];
  image: string;
};

export const STUDENT_LIFE_SLIDES: StudentLifeSlide[] = [
  {
    id: "campus",
    number: "01",
    label: "Campus Life",
    place: "Gurugram · On-campus",
    title: "A campus built like",
    titleAccent: "a working city.",
    tagline: "Classrooms · Auditorium · Food court · Studios · Labs",
    body: "Set in the heart of Gurugram's business district, the MU campus is a compact, working city. Classrooms wired with real-time tech, an auditorium that hosts founders and CEOs every week, a food court that runs into late-night jam sessions, and Starbucks, KFC, Cafe Delhi Heights and Bikanervala on campus itself. The airport is 7.8 km away and Cyber City is a 750m walk.",
    facts: ["Cyber City · 750m", "Airport · 7.8 km", "On-campus F&B", "Gym & clinic on site"],
    image: "/assets/student-life/campus-life-gurugram.webp",
  },
  {
    id: "accommodation",
    number: "02",
    label: "Student Accommodation",
    place: "On-campus · 24/7",
    title: "Live where the",
    titleAccent: "campus never sleeps.",
    tagline: "On-campus residences · Centralised AC · Fully managed",
    body: "MU hostels sit steps from the classrooms, so a 2AM whiteboard session or a pre-dawn founder call is just a walk down the corridor. Rooms come with a personal study nook, centralised AC, ample storage and a tech-savvy setup. Community hubs, social areas, multi-purpose rooms, spacious parking, modern infrastructure, and round-the-clock staff and security keep the day moving without friction.",
    facts: ["Centralised AC rooms", "Community hubs", "24/7 staff & security", "Managed housekeeping"],
    image: "/assets/student-life/student-accommodation.jpg",
  },
  {
    id: "activities",
    number: "03",
    label: "Clubs & Activities",
    place: "20+ Clubs · Year-round fests",
    title: "Clubs, fests,",
    titleAccent: "and studio nights.",
    tagline: "20+ student-run clubs · Annual fests · Sports leagues · Content studio",
    body: "The second campus runs on 20+ student-led clubs (Investment, Consulting, Product & Design, Marketing, Debate, Model UN, Sports, Music and more), each backed by a faculty mentor and shipping something every week. The calendar is stacked with the annual cultural fest, sports leagues, hackathons, pitch nights, and open-mic sessions in the content studio.",
    facts: ["20+ Clubs", "Annual fest", "Sports leagues", "Hackathons & open mics"],
    image: "/assets/student-life/clubs-fests.jpg",
  },
];

export const TUESDAY_TEASER = {
  label: "A Tuesday on campus",
  title: "A day at Masters' Union University can be",
  titleAccent: "rather unusual.",
  /* Live copy has an em dash after "hour by hour"; a colon here. */
  body: "One Tuesday, hour by hour: Shopify orders before breakfast, a lecture from the people who ran Airtel and Zomato, a content shoot in the corridor, and a hostel that runs like a startup.",
  cta: "See a day in the life",
  href: STUDENT_LIFE_URL,
  hours: "7:30am to 7:30pm",
  image: "/assets/student-life/learning-beyond-classroom.webp",
  imageAlt: "Students working together around a project table at Masters' Union",
};
