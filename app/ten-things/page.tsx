// /ten-things: the ten facts as a stack of cards (TenThingsStack.tsx).
import type { Metadata } from "next";
import TenThingsStack from "@/components/home/TenThingsStack";

export const metadata: Metadata = {
  title: "Ten things worth knowing | Masters' Union",
  description: "Ten things worth knowing about Masters' Union University. Every number checkable.",
};

export default function Page() {
  return (
    <main className="home-page">
      <TenThingsStack />
    </main>
  );
}
