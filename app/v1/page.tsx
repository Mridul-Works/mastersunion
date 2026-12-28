// /v1: the homepage with a logo intro in front of it. The intro (white screen,
// the wordmark, its "m" picked out in the MU gradient, the gradient growing
// over the screen as you scroll) opens onto the homepage hero. The sections
// after the hero are the homepage's own, in the same order as app/page.tsx.
import MuIntro from "@/components/v1/MuIntro";
import HomeHero from "@/components/home/HomeHero";
import TenThings from "@/components/home/TenThings";
import CampusStories from "@/components/home/CampusStories";
import Doors from "@/components/home/Doors";
import TuesdayTeaser from "@/components/home/TuesdayTeaser";
import Career from "@/components/home/Career";
import FounderQuote from "@/components/home/FounderQuote";
import Entrepreneurship from "@/components/home/Entrepreneurship";
import Partnerships from "@/components/home/Partnerships";
import Masters from "@/components/home/Masters";
import FacultyModel from "@/components/home/FacultyModel";
import CampusRadio from "@/components/home/CampusRadio";
import StudentLife from "@/components/home/StudentLife";

export default function Page() {
  return (
    <main className="home-page v1-page">
      <MuIntro>
        <HomeHero />
      </MuIntro>
      <TenThings />
      <CampusStories />
      <Doors />
      <TuesdayTeaser />
      <Career />
      <FounderQuote />
      <Entrepreneurship />
      <Partnerships />
      <Masters />
      <FacultyModel />
      <CampusRadio />
      <StudentLife />
    </main>
  );
}
