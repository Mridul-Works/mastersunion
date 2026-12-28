'use client';

// Arrival motion for any homepage block: a div whose `.arrive-rise` children
// (and `.mu-card__line`) arrive once, when a quarter of it is on screen (see
// lib/arrive-once.ts and app/styles/home/shared.css). Server components can use
// it. Wrap one block at a time, not a whole section, so each arrives in view.
import type { ReactNode } from "react";
import { useArriveOnce } from "@/lib/arrive-once";

export default function Arrive({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useArriveOnce<HTMLDivElement>();
  return (
    <div ref={ref} className={`arrive ${className}`.trim()}>
      {children}
    </div>
  );
}
