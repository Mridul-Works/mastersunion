// /test2: the section of /ten-things (TenThingsStack) followed by the section
// of /stories (StoriesSwiper). Shared components: a change shows on both pages.
import type { Metadata } from "next";
import TenThingsStack from "@/components/home/TenThingsStack";
import StoriesSwiper from "@/components/home/StoriesSwiper";

export const metadata: Metadata = {
  title: "Test 2 | Masters' Union",
};

export default function Page() {
  return (
    <main className="home-page">
      <TenThingsStack />
      <StoriesSwiper embedded />
    </main>
  );
}
