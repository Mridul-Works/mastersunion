import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CursorTone = "yellow" | "green" | "orange" | "blue";

export function CursorTag({ label, tone = "yellow", className }: { label: string; tone?: CursorTone; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("rd-cursor", `rd-cursor--${tone}`, className)}>
      <svg className="rd-cursor__arrow" viewBox="0 0 18 18" focusable="false"><path d="M1 1l6 15 2.5-6L16 7.5z" /></svg>
      <span className="rd-cursor__pill">{label}</span>
    </span>
  );
}

/** Child of an element with class "rd-sel". Use inset when the host has overflow: hidden. */
export function SelectionHandles({ label, dim, inset = false, className }: { label?: string; dim?: string; inset?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("rd-sel__decor", inset && "rd-sel__decor--inset", className)}>
      <span className="rd-sel__handle rd-sel__handle--tl" />
      <span className="rd-sel__handle rd-sel__handle--tr" />
      <span className="rd-sel__handle rd-sel__handle--bl" />
      <span className="rd-sel__handle rd-sel__handle--br" />
      {label ? <span className="rd-sel__label">{label}</span> : null}
      {dim ? <span className="rd-sel__dim">{dim}</span> : null}
    </span>
  );
}

const arrowIcons = { right: ArrowRight, down: ArrowDown, "up-right": ArrowUpRight } as const;

export function ArrowChip({ direction = "right", className }: { direction?: keyof typeof arrowIcons; className?: string }) {
  const Icon = arrowIcons[direction];
  return (
    <span aria-hidden="true" className={cn("rd-btn__chip", className)}>
      <Icon className="rd-btn__chip-icon" />
    </span>
  );
}
