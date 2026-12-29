// /stories: "Stories from inside the Union" as a swiper of cards (StoriesSwiper.tsx).
import type { Metadata } from "next";
import StoriesSwiper from "@/components/home/StoriesSwiper";

export const metadata: Metadata = {
  title: "Stories from inside the Union | Masters' Union",
  description: "Notes from campus: our people, experiments, milestones, and the ideas taking shape here.",
};

export default function Page() {
  return (
    <main className="home-page">
      <StoriesSwiper />
    </main>
  );
}
