import HomeHero from "@/components/home/HomeHero";
import HeroProof from "@/components/home/HeroProof";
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

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <HeroProof />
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
