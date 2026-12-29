// The ten cards on /ten-things. Copy, figures, links and the first photo of
// each card are from the "Ten things" deck on mastersunion.org
// (.home-chapter-deck); em dashes replaced, and the intro's "Scroll sideways"
// changed because this page scrolls down. The other photos are ones already on
// this site. `tone` is the live card's colour (04 darkened so white text is
// readable, 10 changed because the live deck repeats 09's).
// Figures differ from data/home/ten-things.ts (older copy) on purpose.

export type StackPhoto = { src: string; alt: string; tag: string; focus?: string };
export type StackCard = {
  n: string;
  tag: string;
  tone: string;
  headline: string;
  body: string;
  stats: { value: string; label: string }[];
  note?: string;
  cta: { label: string; href: string };
  photos: StackPhoto[];
};

const MU = "https://mastersunion.org";
const IMG = "/assets/ten-things";
const FOUNDERS = "/assets/entrepreneurship/founders";

export const STACK_TITLE = "Ten things worth knowing about Masters' Union University.";
export const STACK_INTRO = "Ten cards. Every number checkable. Keep scrolling.";

export const STACK_CARDS: StackCard[] = [
  {
    n: "01",
    tag: "Curriculum",
    tone: "#6b1f2a",
    headline: "Your grade depends on how much money you made",
    body: "Revenue, profit, NPS, real customers: that's the report card here. In Term 1, one cohort of 50 teams ran live e-commerce businesses and collectively crossed ₹3.38 crore in 2.5 months. The exam was the market.",
    stats: [
      { value: "₹3.38 Cr", label: "cohort revenue" },
      { value: "₹45L", label: "top team" },
      { value: "50", label: "competing teams" },
    ],
    cta: { label: "How we teach", href: `${MU}/about-us` },
    photos: [
      { src: `${IMG}/01-d2c-dropshipping-mela.jpg`, alt: "Students running stalls at the D2C dropshipping fair", tag: "DROPSHIPPING FAIR" },
      { src: `${IMG}/ten-things-cover.jpg`, alt: "Students laughing around a tablet at a campus table", tag: "ON CAMPUS" },
      { src: "/assets/student-life/learning-beyond-classroom.webp", alt: "Four students working over printed layouts at a project table", tag: "PROJECT TABLE" },
    ],
  },
  {
    n: "02",
    tag: "Entrepreneurship",
    tone: "#1f4d3f",
    headline: "Our students built startups worth ₹600 crore",
    body: "50+ student startups. 180+ jobs created. ₹15 Cr+ in grants offered. Student ventures run at ₹319.8 Cr+ annualised revenue. Six MU startups, including MemoTag, built by a first-year undergrad, have appeared on Shark Tank India.",
    stats: [
      { value: "₹600 Cr+", label: "total valuation" },
      { value: "₹319.8 Cr+", label: "annualised revenue" },
      { value: "6", label: "Shark Tank India" },
      { value: "180+", label: "jobs created" },
    ],
    cta: { label: "Meet the founders", href: `${MU}/student-entrepreneurship` },
    photos: [
      { src: `${IMG}/02-entrepreneurship-students.jpg`, alt: "Student founders working together", tag: "STUDENT FOUNDERS" },
      { src: `${FOUNDERS}/memotag.webp`, alt: "The founder of MemoTag", tag: "MEMOTAG" },
      { src: `${FOUNDERS}/bullspree.webp`, alt: "The founders of Bullspree", tag: "BULLSPREE" },
    ],
  },
  {
    n: "03",
    tag: "Demo Day",
    tone: "#0f3d2e",
    headline: "150+ VCs fly in every year to hear our students pitch",
    body: "Sequoia. Nexus. Antler. InfoEdge. They come to us. Demo Day compresses 6–8 months of investor access into one afternoon. Follow-up meetings are offered on the spot. ₹11 Cr+ in equity-free grants have been awarded through the Venture Initiation Programme.",
    stats: [
      { value: "150+", label: "VCs at Demo Day" },
      { value: "₹11 Cr+", label: "grants awarded" },
      { value: "185+", label: "startups built in VIP" },
    ],
    cta: { label: "Watch Demo Day", href: `${MU}/student-entrepreneurship` },
    photos: [
      { src: `${IMG}/03-demo-day-speaker.jpg`, alt: "A student founder pitching on stage at Demo Day", tag: "DEMO DAY", focus: "50% 42%" },
      { src: `${FOUNDERS}/playsuper.webp`, alt: "The founders of PlaySuper", tag: "PLAYSUPER" },
      { src: `${FOUNDERS}/hive-school.webp`, alt: "The founders of Hive School", tag: "HIVE SCHOOL" },
    ],
  },
  {
    n: "04",
    tag: "Food Lab",
    tone: "#8a6109",
    headline: "We built a food incubator with real kitchens inside a B-school",
    body: "Most schools have a cafeteria. We have Food Lab, a fully equipped commercial kitchen where students launch actual food brands, handle FSSAI compliance, and onboard to Swiggy & Zomato. Lexi's is already Gurgaon's highest-rated sandwich brand.",
    stats: [
      { value: "4.5+", label: "Lexi's Zomato rating" },
      { value: "₹1 Cr+", label: "ARR" },
      { value: "Cohort '24", label: "founded" },
    ],
    cta: { label: "Visit the Food Lab website", href: "https://foodlab.mastersunion.org/" },
    photos: [
      { src: `${IMG}/08-food-lab-packaging-v2.webp`, alt: "Packaged products from the Food Lab", tag: "FOOD LAB" },
      { src: `${FOUNDERS}/lexis.webp`, alt: "The Lexi's team in Lexi's T-shirts", tag: "LEXI'S" },
      { src: `${FOUNDERS}/woodys-pizzeria.webp`, alt: "The founder of Woody's Pizzeria", tag: "WOODY'S PIZZERIA" },
    ],
  },
  {
    n: "05",
    tag: "Immersions",
    tone: "#b5482a",
    headline: "A term travelling 7,000 km across India. Or flying to INSEAD. Your call.",
    body: "The Bharat Immersion covers 8 hubs, 20+ cities, Chandni Chowk to Darjeeling's tea estates, with 40+ CXO sessions and academic credits. The Global Immersion takes students to INSEAD, Boeing, BMW across 7 countries. Both optional. Both count for your degree.",
    stats: [
      { value: "7,000 km", label: "Bharat route" },
      { value: "7", label: "countries" },
      { value: "40+", label: "CXO sessions" },
      { value: "50+", label: "1-day immersions" },
    ],
    cta: { label: "Explore immersions", href: `${MU}/immersions` },
    photos: [
      { src: `${IMG}/05-immersion-slide.webp`, alt: "Students in Global Immersion T-shirts on a company visit in Japan", tag: "GLOBAL IMMERSION" },
      { src: "/assets/doors/panel-immersions.webp", alt: "Three students talking with a workshop owner among shelves of brass figurines", tag: "WORKSHOP VISIT", focus: "50% 45%" },
    ],
  },
  {
    n: "06",
    tag: "Faculty",
    tone: "#1c1c1c",
    headline: "40% of our faculty are sitting CEOs and MDs. Not retired. Sitting.",
    body: "The MD of Morgan Stanley. The CEO of Man Matters. A former Chief Economist of the RBI. They run full courses, not guest lectures. The other 60% are IIM PhDs and professors from MIT Sloan, Cambridge, and Imperial College London.",
    stats: [
      { value: "40%", label: "industry practitioners" },
      { value: "200+", label: "industry experts" },
      { value: "30%", label: "Ivy-league visiting faculty" },
    ],
    cta: { label: "Meet the faculty", href: `${MU}/faculty` },
    photos: [
      { src: `${IMG}/09-faculty-speaker.jpg`, alt: "A faculty member teaching a class", tag: "IN CLASS" },
      { src: "/assets/faculty-model/photo1.webp", alt: "Rajat Mathur, Managing Director, Morgan Stanley", tag: "MORGAN STANLEY" },
      { src: "/assets/faculty-model/photo6.webp", alt: "Rohit Kapoor, CEO, Food Marketplace, Swiggy", tag: "SWIGGY" },
    ],
  },
  {
    n: "07",
    tag: "Term 2",
    tone: "#4b2240",
    headline: "Building a YouTube channel with real subscribers is the homework",
    body: "100+ channels built. 5 million cumulative followers. Campus has dedicated creative studios. Students learn marketing by becoming the product. The assignment: grow a real audience. Some got very, very good at it.",
    stats: [
      { value: "100+", label: "channels built" },
      { value: "5 Mn+", label: "cumulative followers" },
    ],
    cta: { label: "See the content", href: `${MU}/creator-challenge` },
    photos: [
      { src: `${IMG}/06-creator-challenge.jpg`, alt: "Two students checking a shot on a camera", tag: "CREATOR CHALLENGE", focus: "50% 45%" },
      { src: "/assets/student-life/clubs-fests.jpg", alt: "A performer on stage in front of a student crowd at Unmute 2025", tag: "UNMUTE 2025" },
    ],
  },
  {
    n: "08",
    tag: "Get Prepped",
    tone: "#14233f",
    headline: "Need a McKinsey partner at 11pm before your interview? We have one on call.",
    body: "500+ mentors on demand: interview prep, startup advice, academic help. Available in under an hour. Not a forum. Not a chatbot. A real person who has done the thing you're trying to do, answering your call.",
    stats: [
      { value: "500+", label: "mentors on call" },
      { value: "<1 hr", label: "response time" },
      { value: "Free", label: "for all students" },
    ],
    cta: { label: "Meet the mentors", href: `${MU}/mentors` },
    photos: [
      { src: `${IMG}/07-mentors-collab.jpg`, alt: "A mentor talking with a student over a laptop", tag: "MENTOR SESSION" },
      { src: "/assets/doors/panel-coaching.webp", alt: "A coach presenting to a seated audience", tag: "COACHING" },
    ],
  },
  {
    n: "09",
    tag: "Founder's Fellowship",
    tone: "#4a5a1e",
    headline: "If your startup fails, we pay your rent while you figure it out",
    body: "The Founder's Fellowship gives you ₹50,000/month for a full year post-graduation to keep building. No cap on how many we award. If it doesn't work out, you sit for placements with the next batch. A safety net with no ceiling.",
    stats: [
      { value: "₹50,000", label: "monthly stipend" },
      { value: "1 year", label: "runway" },
      { value: "Unlimited", label: "fellowships per cohort" },
    ],
    cta: { label: "Learn about the fellowship", href: `${MU}/student-entrepreneurship` },
    photos: [
      { src: `${IMG}/founders-fellowship.webp`, alt: "A student founder presenting his startup on stage", tag: "FOUNDER'S FELLOWSHIP" },
      { src: `${IMG}/10-campus-build.jpg`, alt: "The campus atrium under a lit BUILD sign", tag: "CAMPUS" },
    ],
  },
  {
    n: "10",
    tag: "Placements",
    tone: "#1e2b58",
    headline: "Our alumni salaries grow 10–20% every single year after they leave",
    body: "The 2021 batch placed at ₹29L, and they're now at ₹41L+. The 2022 batch is already at ₹43L. Average salary jump from pre-MBA: 3x. 28% of offers are Founder's Office or Chief of Staff roles. Highest CTC: ₹61.98L.",
    stats: [
      { value: "₹61.98L", label: "highest CTC" },
      { value: "3x", label: "pre-MBA salary jump" },
      { value: "10–20%", label: "annual growth" },
    ],
    note: "And we're only 4 years old.",
    cta: { label: "See placement report", href: `${MU}/placements` },
    photos: [
      { src: `${IMG}/04-careers-graduation.webp`, alt: "Graduates celebrating at convocation", tag: "CONVOCATION" },
      { src: "/assets/career/daniel-nath.webp", alt: "Daniel Nath, Strategy Lead at Google", tag: "GOOGLE", focus: "50% 14%" },
      { src: "/assets/news/placements-grads.webp", alt: "Six graduates in gowns and yellow stoles", tag: "GRADUATES", focus: "50% 40%" },
    ],
  },
];
