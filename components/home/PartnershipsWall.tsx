"use client";

// Filter and logo grid for Partnerships. All 28 tiles are rendered; the filter
// hides the tiles of the other kind with the `hidden` attribute.
import { useState } from "react";
import type { PartnerKind, PartnerLogo } from "@/data/home/partnerships";

type Filter = "all" | PartnerKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "academic", label: "Academic" },
  { id: "corporate", label: "Corporate" },
];

export default function PartnershipsWall({ logos }: { logos: PartnerLogo[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const countOf = (id: Filter) => (id === "all" ? logos.length : logos.filter((logo) => logo.kind === id).length);

  return (
    <div className="partners__wall">
      <div className="partners__filters" role="group" aria-label="Filter partners">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="partners__filter"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}{" "}
            <span className="partners__filter-count">{countOf(item.id)}</span>
          </button>
        ))}
      </div>

      <ul role="list" className="partners__grid">
        {logos.map((logo) => (
          <li key={logo.name} className="partners__tile" hidden={filter !== "all" && logo.kind !== filter}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </div>
  );
}
