/*
 * Every number the homepage story tells, in one place. Components read a fact by key
 * (see components/home/story/Fact.tsx) so a figure is never typed twice.
 *
 * `confirm: true` marks a value picked from conflicting figures on mastersunion.org
 * (see docs/plans/2026-12-23-homepage-story.md, section 6). Admissions should confirm
 * these before launch.
 */

import { placementReportUrl } from "@/data/home/showcase-core";

export type FactSource = { label: string; href?: string };

export type Fact = {
  /** What is shown, e.g. "₹3.38 Cr". */
  display: string;
  /** Short caption under the number. */
  label: string;
  source: FactSource;
  /** Cohort or year the number belongs to, when it is cohort-specific. */
  cohort?: string;
  confirm?: boolean;
};

const site: FactSource = { label: "mastersunion.org, 2026" };
const placementReport: FactSource = { label: "PG TBM Placement Report 2026", href: placementReportUrl };
const ventureReport: FactSource = {
  label: "Entrepreneurship Report",
  href: "https://files.mastersunion.link/Report/Entrepreneurship_Report.pdf",
};

export const facts = {
  // 03 A Tuesday
  "curriculum.cohortRevenue": { display: "₹3.38 Cr", label: "Revenue by one cohort in 2.5 months", source: site },
  "curriculum.topTeam": { display: "₹45L", label: "Top team's revenue", source: site },
  "curriculum.teams": { display: "50", label: "Live businesses in one term", source: site },
  "foodlab.lexisRating": { display: "4.5+", label: "Lexi's rating on Zomato", source: site },
  "foodlab.lexisArr": { display: "₹1 Cr+", label: "Lexi's annual revenue run rate", source: site },
  "creator.channels": { display: "100+", label: "Channels built by students", source: site },
  "creator.followers": { display: "5 Mn+", label: "Followers, combined", source: site },
  "life.clubs": { display: "20+", label: "Student-run clubs", source: site },
  "mentors.count": { display: "500+", label: "Mentors on call", source: site },
  "mentors.response": { display: "<1 hr", label: "To reach one", source: site },

  // 04 Who teaches
  "faculty.count": { display: "500+", label: "Faculty", source: site },
  "faculty.phds": { display: "60+", label: "PhDs", source: site },
  "faculty.practitionerShare": { display: "40%", label: "Industry practitioners", source: site, confirm: true },
  "faculty.fullTimeShare": { display: "30%", label: "Full-time faculty", source: site, confirm: true },
  "faculty.visitingShare": { display: "30%", label: "Visiting faculty", source: site, confirm: true },

  // 05 Where it leads: Build
  "ventures.demoDayVcs": { display: "150+", label: "VCs at Demo Day every year", source: site },
  "ventures.grants": { display: "₹11 Cr+", label: "Equity-free grants awarded", source: site, confirm: true },
  "ventures.value": { display: "₹593 Cr", label: "Company value built by student ventures", source: ventureReport, confirm: true },
  "ventures.revenue": { display: "₹319.8 Cr+", label: "Annualised revenue of student ventures", source: site },
  "ventures.jobs": { display: "180+", label: "Jobs created", source: site },
  "ventures.sharkTank": { display: "6", label: "Ventures on Shark Tank India", source: site },

  // 05 Where it leads: Get hired
  "careers.highestCtc": { display: "₹2.21 Cr", label: "Highest CTC", source: placementReport, cohort: "PG TBM, Class of 2026", confirm: true },
  "careers.averageCtc": { display: "₹33.24 LPA", label: "Average CTC", source: placementReport, cohort: "PG TBM, Class of 2026" },
  "careers.recruiters": { display: "116", label: "Recruiting organisations", source: placementReport, cohort: "PG TBM, Class of 2026" },
  "careers.internationalOffers": { display: "24", label: "International offers", source: placementReport, cohort: "PG TBM, Class of 2026" },
  "careers.batch2021Start": { display: "₹29L", label: "2021 batch, at placement", source: site, cohort: "Class of 2021" },
  "careers.batch2021Now": { display: "₹41L+", label: "2021 batch, today", source: site, cohort: "Class of 2021" },
  "careers.growth": { display: "10 to 20%", label: "Salary growth a year after graduating", source: site },

  // Where both paths meet
  "fellowship.stipend": { display: "₹50,000", label: "A month, for a year after graduating", source: site },

  // 06 Beyond campus
  "immersion.bharatKm": { display: "7,000 km", label: "The Bharat route", source: site },
  "immersion.cities": { display: "20+", label: "Cities across 8 hubs", source: site },
  "immersion.cxo": { display: "40+", label: "CXO sessions on the road", source: site },
} satisfies Record<string, Fact>;

export type FactKey = keyof typeof facts;

export function getFact(key: FactKey): Fact {
  return facts[key];
}
