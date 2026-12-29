// /assets: brand assets in motion. For now the scribble, growing in four ways.
import type { Metadata } from "next";
import Scribbles from "@/components/assets/Scribbles";

export const metadata: Metadata = {
  title: "Assets | Masters' Union",
  description: "The Masters' Union scribble, growing in four ways.",
};

export default function Page() {
  return (
    <main className="home-page assets-page flex flex-1 flex-col">
      <Scribbles />
    </main>
  );
}
