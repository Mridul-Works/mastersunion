// "10 things to know about Masters' Union": one short, figure-led title per
// slide (the layered slider wants one-liners so the dimmed neighbours show at
// the edges). Figures from the v1 branch's data/home/ten-things.ts; photos
// copied from mastersunion.org into public/assets/ten-things/.
// Placeholder content for now: venture value and faculty mix were marked
// confirm on v1 and need admissions sign-off before launch.

export type TenThing = {
  n: string;
  title: string;
  image: string;
  alt: string;
};

const IMG = "/assets/ten-things";

export const TEN_THINGS: TenThing[] = [
  { n: "01", title: "₹3.38 Cr earned before midterms", image: `${IMG}/01-d2c-dropshipping-mela.jpg`, alt: "Students running stalls at the D2C dropshipping fair" },
  { n: "02", title: "₹593 Cr in student startups", image: `${IMG}/02-entrepreneurship-students.jpg`, alt: "Student founders working together" },
  { n: "03", title: "₹27.78L median CTC, audited", image: `${IMG}/03-demo-day-speaker.jpg`, alt: "A speaker on stage at Demo Day" },
  { n: "04", title: "17% chose to build", image: `${IMG}/04-careers-graduation.webp`, alt: "Graduates celebrating at convocation" },
  { n: "05", title: "7,000 km across Bharat", image: `${IMG}/05-immersion-slide.webp`, alt: "Students on an immersion visit" },
  { n: "06", title: "46M+ reach in one term", image: `${IMG}/06-creator-challenge.jpg`, alt: "Students filming for the Creator Challenge" },
  { n: "07", title: "500+ mentors on call", image: `${IMG}/07-mentors-collab.jpg`, alt: "A mentor working with students" },
  { n: "08", title: "₹1 Cr+ from a student kitchen", image: `${IMG}/08-food-lab-packaging-v2.webp`, alt: "Packaged products from the Food Lab" },
  { n: "09", title: "40% taught by practitioners", image: `${IMG}/09-faculty-speaker.jpg`, alt: "A faculty member teaching a class" },
  { n: "10", title: "750 m from Google", image: `${IMG}/10-campus-build.jpg`, alt: "The Masters' Union campus at DLF Cyberpark" },
];
