/*
 * Chapter 03: a typical Tuesday at Masters' Union, hour by hour. The times frame the
 * story; the claims in each hour come from data/home/facts.ts.
 */

import type { FactKey } from "@/data/home/facts";
import type { Stage } from "@/lib/persona";

export type TuesdayHour = {
  id: string;
  /** 24-hour time, "07:30". The chapter clock scrubs between these. */
  time: string;
  kicker: string;
  title: string;
  /** Words of the title set in Fraunces italic. Must appear in `title`. */
  accent?: string;
  body: string;
  facts: FactKey[];
  image: string;
  imageAlt: string;
  link?: { label: string; href: string; external?: boolean };
  /** Stages for whom this hour is the most relevant one (highlighted when picked). */
  stages?: Stage[];
};

export const tuesdayHours: TuesdayHour[] = [
  {
    id: "orders",
    time: "07:30",
    kicker: "Term 1 · Curriculum",
    title: "Orders before breakfast.",
    accent: "before breakfast.",
    body: "In Term 1, 50 teams ran live e-commerce businesses. Revenue, profit and real customers are the report card. The exam is the market.",
    facts: ["curriculum.cohortRevenue", "curriculum.topTeam", "curriculum.teams"],
    image: "/__l5e/assets-v1/d0356860-cd41-4289-8439-6297e93e93df/d2c-dropshipping-mela.jpg",
    imageAlt: "Students selling their products at a campus market",
    stages: ["school", "graduate"],
  },
  {
    id: "class",
    time: "10:00",
    kicker: "Class",
    title: "Taught by someone running a company.",
    accent: "running a company.",
    body: "The people at the front of the room ran Airtel, Tesco and NASA's knowledge office. They run full courses, not guest lectures.",
    facts: ["faculty.practitionerShare"],
    image: "/__l5e/assets-v1/d215d8ff-2ada-4c52-a8c2-2de5c099be9a/faculty-speaker.jpg",
    imageAlt: "An industry leader teaching a class at Masters' Union",
    stages: ["working"],
  },
  {
    id: "food-lab",
    time: "13:00",
    kicker: "Food Lab",
    title: "Lunch is a product launch.",
    accent: "product launch.",
    body: "Food Lab is a commercial kitchen where students launch food brands, handle FSSAI compliance and go live on Swiggy and Zomato.",
    facts: ["foodlab.lexisRating", "foodlab.lexisArr"],
    image: "/__l5e/assets-v1/f056732c-edc7-4836-87c0-f74259342c24/food-lab-packaging-v2.webp",
    imageAlt: "Packaged products from a student food brand",
    link: { label: "Visit the Food Lab", href: "https://foodlab.mastersunion.org/", external: true },
    stages: ["family"],
  },
  {
    id: "studio",
    time: "16:00",
    kicker: "Term 2 · Marketing",
    title: "Homework has subscribers.",
    accent: "subscribers.",
    body: "Term 2's assignment: grow a real audience. Students learn marketing by becoming the product, in campus studios built for it.",
    facts: ["creator.channels", "creator.followers"],
    image: "/assets/creator-challenge-CxxLMMPW.jpg",
    imageAlt: "Students filming content in a campus studio",
  },
  {
    id: "clubs",
    time: "19:00",
    kicker: "Clubs and fests",
    title: "20+ clubs. Never a quiet night.",
    accent: "Never a quiet night.",
    body: "Investment, Consulting, Product, Debate, Model UN, Sports and Music, each with a faculty mentor. Fests, leagues, hackathons and pitch nights all year.",
    facts: ["life.clubs"],
    image: "/__l5e/assets-v1/5c914b45-2bb0-48f5-85bc-a93e0529dda7/widget-clubs-fests-2026.jpg",
    imageAlt: "Students at a campus fest",
  },
  {
    id: "mentor",
    time: "23:00",
    kicker: "Get Prepped",
    title: "A McKinsey partner, on call.",
    accent: "on call.",
    body: "Interview tomorrow? 500+ mentors on demand for interview prep, startup advice and academics. A real person who has done it, not a chatbot.",
    facts: ["mentors.count", "mentors.response"],
    image: "/__l5e/assets-v1/5e4692c3-3495-47f6-acb1-cfa73f1b2ada/mentors-collab.jpg",
    imageAlt: "A mentor working through a problem with students",
  },
  {
    id: "home",
    time: "23:30",
    kicker: "Residences",
    title: "Home is a corridor away.",
    accent: "a corridor away.",
    body: "Residences sit steps from class, with study nooks, community hubs and staff and security around the clock. Cyber City is a 750m walk.",
    facts: [],
    image: "/assets/widget-accommodation-a6UGtGOt.jpg",
    imageAlt: "A student room in the Masters' Union residences",
  },
];
