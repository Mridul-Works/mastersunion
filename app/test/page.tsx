// /test: only "10 things to know" as the taped prints swiper, kept here since
// /v1 moved to the stack of cards (TenThingsStack), and Campus Stories (#news)
// as taped prints, kept here since /v1 moved to StoriesSwiper.
import TenThingsPrints from "@/components/home/TenThingsPrints";
import CampusStories from "@/components/home/CampusStories";

export default function Page() {
  return (
    <main className="home-page">
      <TenThingsPrints />
      <CampusStories look="prints" />
    </main>
  );
}
