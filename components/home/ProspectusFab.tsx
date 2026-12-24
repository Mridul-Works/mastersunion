"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const muMarkImg = "/__l5e/assets-v1/876ca05a-4b45-4296-b0b1-8a7281e98c66/mu-mark.png";

type Position = { x: number; y: number };

type DragState = {
  dx: number;
  dy: number;
  sx: number;
  sy: number;
  moved: boolean;
};

export function ProspectusFab({ onOpen, suppressed = false }: { onOpen: () => void; suppressed?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const fabRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const place = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setPosition((prev) =>
        prev
          ? {
              x: Math.min(Math.max(8, prev.x), width - 52 - 8),
              y: Math.min(Math.max(8, prev.y), height - 52 - 8),
            }
          : { x: width - 52 - 34, y: height - 52 - (width < 640 ? 150 : 110) },
      );
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  if (hidden || !position) return null;

  return (
    <div
      ref={fabRef}
      className="group prospectus-fab"
      // Suppressed (chapter 07 in view) hides it without unmounting, so dismissal and drag position survive.
      style={{ left: position.x, top: position.y, visibility: suppressed ? "hidden" : undefined }}
      aria-hidden={suppressed || undefined}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label="Read the university prospectus (drag to move)"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("[data-close]")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = {
            dx: e.clientX - position.x,
            dy: e.clientY - position.y,
            sx: e.clientX,
            sy: e.clientY,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          const drag = dragRef.current;
          if (!drag) return;
          if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) drag.moved = true;
          if (!drag.moved) return;
          setPosition({
            x: Math.min(Math.max(8, e.clientX - drag.dx), window.innerWidth - 52 - 8),
            y: Math.min(Math.max(8, e.clientY - drag.dy), window.innerHeight - 52 - 8),
          });
        }}
        onPointerUp={() => {
          const drag = dragRef.current;
          dragRef.current = null;
          if (drag && !drag.moved) onOpen();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onOpen();
        }}
        className="prospectus-fab__button"
      >
        <img
          src={muMarkImg}
          alt=""
          aria-hidden="true"
          className="prospectus-fab__icon"
          draggable={false}
        />
      </div>
      <span className="font-tech prospectus-fab__label">
        Prospectus
      </span>
      <button
        type="button"
        data-close
        onClick={() => setHidden(true)}
        aria-label="Hide prospectus button"
        className="prospectus-fab__close"
      >
        <X className="prospectus-fab__close-icon" />
      </button>
    </div>
  );
}
