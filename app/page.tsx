import HomeHero from "@/components/home/HomeHero";
import TenThings from "@/components/home/TenThings";
import Doors from "@/components/home/Doors";
import Masters from "@/components/home/Masters";
import Career from "@/components/home/Career";
import FacultyModel from "@/components/home/FacultyModel";
import CampusStories from "@/components/home/CampusStories";

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <TenThings />
      <Doors />
      <CampusStories />
      <Masters />
      <Career />
      <FacultyModel />
    </main>
  );
}
