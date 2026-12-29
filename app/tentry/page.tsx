// /tentry: the two one-screen versions of Ten Things to choose from, the book
// (also on /v1) and the slider. Delete the page once one is picked.
import type { Metadata } from "next";
import TenThingsBook from "@/components/home/TenThingsBook";
import TenThingsSlider from "@/components/home/TenThingsSlider";

export const metadata: Metadata = {
  title: "Ten Things trials | Masters' Union",
  robots: { index: false },
};

export default function Page() {
  return (
    <main className="home-page">
      <TenThingsBook id="book" />
      <TenThingsSlider id="slider" />
    </main>
  );
}
