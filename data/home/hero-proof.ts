// The four figures that used to sit at the foot of the hero, now in the
// breather band right after it (components/home/HeroProof.tsx).
export type ProofFigure = { to: number; pre?: string; post?: string; label: string };

export const HERO_PROOF: ProofFigure[] = [
  { to: 593, pre: "₹", post: " Cr", label: "portfolio value" },
  { to: 30, post: "+", label: "startups incubated" },
  { to: 5, pre: "₹", post: " Cr", label: "student-run fund" },
  { to: 6, label: "on Shark Tank India" },
];
