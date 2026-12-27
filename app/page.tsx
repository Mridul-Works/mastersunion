import HomeHero from "@/components/home/HomeHero";
import TenThings from "@/components/home/TenThings";
import CampusStories from "@/components/home/CampusStories";
import Doors from "@/components/home/Doors";
import FacultyModel from "@/components/home/FacultyModel";
import Masters from "@/components/home/Masters";
import TuesdayTeaser from "@/components/home/TuesdayTeaser";
import Career from "@/components/home/Career";
import FounderQuote from "@/components/home/FounderQuote";
import Entrepreneurship from "@/components/home/Entrepreneurship";
import Partnerships from "@/components/home/Partnerships";
import CampusRadio from "@/components/home/CampusRadio";
import StudentLife from "@/components/home/StudentLife";

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <TenThings />
      <CampusStories />
      <Doors />
      <FacultyModel />
      <Masters />
      <TuesdayTeaser />
      <Career />
      <FounderQuote />
      <Entrepreneurship />
      <Partnerships />
      <CampusRadio />
      <StudentLife />
    </main>
  );
}
