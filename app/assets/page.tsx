// /assets: brand assets in motion. The scribble growing in four ways,
// and the ruler marker in four versions.
import type { Metadata } from "next";
import Rulers from "@/components/assets/Rulers";
import Scribbles from "@/components/assets/Scribbles";

export const metadata: Metadata = {
  title: "Assets | Masters' Union",
  description: "The Masters' Union scribble and ruler marker, in motion.",
};

export default function Page() {
  return (
    <main className="home-page assets-page flex flex-1 flex-col">
      <Scribbles />
      <Rulers />
    </main>
  );
}
