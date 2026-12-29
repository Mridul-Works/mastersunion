// /v1: the homepage with a logo loader in front of it. The loader (the logo on
// white paper; the first scroll tears the paper open along the logo's scribble
// in about a second) opens onto the homepage hero. The sections after the hero
// are the homepage's own, in the same order as app/page.tsx, except that the
// figures band (HeroProof) is left out, Ten Things is the stack of cards from
// /ten-things (TenThingsStack), Campus Stories is the swiper from /stories
// (StoriesSwiper), and "Built by students" comes after Campus Stories (#news).
import MuIntro from "@/components/v1/MuIntro";
import HomeHero from "@/components/home/HomeHero";
import BuiltByStudents from "@/components/home/BuiltByStudents";
import TenThingsStack from "@/components/home/TenThingsStack";
import StoriesSwiper from "@/components/home/StoriesSwiper";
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
      <TenThingsStack embedded />
      <StoriesSwiper embedded id="news" />
      <BuiltByStudents />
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
