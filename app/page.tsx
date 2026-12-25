import HomeHero from "@/components/home/HomeHero";
import TenThings from "@/components/home/TenThings";
import CampusStories from "@/components/home/CampusStories";

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <TenThings />
      <CampusStories />
    </main>
  );
}
