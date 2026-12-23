"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowChip, CursorTag, SelectionHandles } from "@/components/home/redesign/Decor";
import { fetchEvents } from "@/lib/server-fns";
import {
  ConnectRegistrationDialog,
  fallbackEvents,
  formatEventDate,
  resolveEventImage,
} from "@/components/site/events";
import { ImagePlaceholder } from "@/components/site/shared";
import { SectionHeading } from "@/components/home/CampusRadio";

type SessionEvent = {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  image?: string;
  format: string;
  duration?: string;
  nextDate: string;
  nextTime: string;
  timezone: string;
  hostName?: string;
  spotsLeft?: number;
  category?: string;
};

// Event times are entered in IST (UTC+5:30).
const IST_OFFSET_MINUTES = 330;

// "06:00 PM" -> minutes after midnight, or undefined when the text does not parse.
function parseTimeToMinutes(value: string | undefined): number | undefined {
  const match = value?.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return hours * 60 + Number(match[2]);
}

// True once the event's start time has passed. Pass `now` explicitly during render.
function hasStarted(
  date: string,
  start: string | undefined,
  end: string | undefined,
  now: Date = new Date(),
): boolean {
  const dateMatch = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!dateMatch) return false;
  const endMinutes = parseTimeToMinutes(start) ?? parseTimeToMinutes(end) ?? 1440;
  const startMs = Date.UTC(
    Number(dateMatch[1]),
    Number(dateMatch[2]) - 1,
    Number(dateMatch[3]),
    0,
    endMinutes - IST_OFFSET_MINUTES,
  );
  return now.getTime() >= startMs;
}

export function EventsSection() {
  const [selected, setSelected] = useState<SessionEvent | null>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  const { data } = useQuery<SessionEvent[]>({
    queryKey: ["upcoming-events"],
    queryFn: () => fetchEvents(),
    staleTime: 300000,
  });

  // The clock is read after mount only, so render never calls Date.now or new Date().
  // Until then the fallback list is empty, so past events never flash.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time clock read after mount, keeps SSR and first client render identical
    setNow(new Date());
  }, []);

  const fallbackSessions = useMemo<SessionEvent[]>(
    () =>
      fallbackEvents
        .filter((event: SessionEvent) => !!now && !hasStarted(event.nextDate, undefined, event.nextTime, now))
        .map((event: SessionEvent) => ({ ...event, category: "General" })),
    [now],
  );

  // Sessions that have already started are dropped, for live data and fallbacks alike.
  const upcoming = useMemo<SessionEvent[]>(
    () =>
      (data ?? []).filter(
        (event: SessionEvent) => !now || !hasStarted(event.nextDate, undefined, event.nextTime, now),
      ),
    [data, now],
  );
  const sessions: SessionEvent[] = upcoming.length ? upcoming : fallbackSessions;
  const total = sessions.length;
  const active = sessions[Math.min(index, total - 1)];
  const dialogEvents =
    selected && !sessions.some((event) => event.id === selected.id)
      ? [selected, ...sessions]
      : sessions;
  const dateLabel = active ? formatEventDate(active.nextDate) : "";

  const go = (delta: number) => {
    setDirection(delta);
    setExpanded(false);
    setIndex((current) => Math.max(0, Math.min(total - 1, current + delta)));
  };

  const goTo = (target: number) => {
    if (target === index) return;
    setDirection(target > index ? 1 : -1);
    setExpanded(false);
    setIndex(target);
  };

  useEffect(() => {
    const element = descriptionRef.current;
    if (element) setCanExpand(element.scrollHeight > element.clientHeight + 2);
  }, [active?.id, active?.description]);

  if (!active) return null;

  const eventImage = active.image;

  const title: ReactNode = (
    <>
      {"Live sessions &"}{" "}
      <span className="live-sessions__title-accent" style={{ fontFamily: "Fraunces, Georgia, serif" }}>
        campus events
      </span>
    </>
  );

  return (
    <div className="live-sessions__column">
      <section className="live-sessions rd-canvas">
        <div className="live-sessions__intro">
          <SectionHeading
            eyebrow="Admissions Connect"
            title={title}
            lede="Register for live campus sessions, webinars, and 1:1 conversations with the admissions team."
          />
        </div>
        <div className="live-sessions__stage">
          <div className="live-sessions__counter">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="live-sessions__counter-current"
              >
                {String(index + 1).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            <span className="live-sessions__counter-separator">/</span>
            <span className="live-sessions__counter-total">{String(total).padStart(2, "0")}</span>
          </div>
          <div className="live-sessions__ghost-layer">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={`admissions-ghost-${index}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
                className="live-sessions__ghost-number"
                style={{ fontSize: "clamp(140px, 27vw, 360px)", lineHeight: 1 }}
              >
                {String(index + 1).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={active.id}
              className="live-sessions__slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="live-sessions__media">
                <div className="live-sessions__frame rd-sel">
                  {eventImage ? (
                    <img
                      key={eventImage}
                      src={resolveEventImage(eventImage)}
                      alt={active.title}
                      className="live-sessions__image"
                      width={900}
                      height={900}
                      loading="eager"
                      fetchPriority="low"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(event) => {
                        const img = event.currentTarget;
                        if (img.dataset.fallback !== "1" && img.src !== eventImage) {
                          img.dataset.fallback = "1";
                          img.src = eventImage;
                        }
                      }}
                    />
                  ) : (
                    <ImagePlaceholder label={active.title} aspect="1/1" className="live-sessions__placeholder" />
                  )}
                  <SelectionHandles inset label="Live session" />
                </div>
                <CursorTag label="Register" tone="orange" className="live-sessions__cursor" />
              </div>
              <div className="live-sessions__copy">
                <motion.div
                  initial={{ y: 24, opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -14, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.72, ease: [0.7, 0, 0.2, 1], delay: 0.12 }}
                  className="live-sessions__copy-inner"
                >
                  <p className="live-sessions__meta">
                    {dateLabel} <span className="live-sessions__meta-separator">·</span> {active.format}
                  </p>
                  <h2 className="live-sessions__title">
                    {active.title}
                  </h2>
                  {active.tagline ? (
                    <p className="live-sessions__tagline">{active.tagline}</p>
                  ) : null}
                  {active.hostName ? (
                    <p className="live-sessions__host">
                      <span className="live-sessions__host-label">
                        Hosted by
                      </span>
                      <span
                        className="live-sessions__host-name"
                        style={{ fontFamily: "Fraunces, Georgia, ui-serif, serif" }}
                      >
                        {active.hostName}
                      </span>
                    </p>
                  ) : null}
                  <p
                    ref={descriptionRef}
                    className={`live-sessions__description ${expanded ? "" : "live-sessions__description--clamped"}`}
                  >
                    {active.description}
                  </p>
                  {canExpand ? (
                    <button
                      type="button"
                      onClick={() => setExpanded((value) => !value)}
                      className="live-sessions__toggle"
                    >
                      {expanded ? "See less" : "See more"}
                    </button>
                  ) : null}
                  <ul className="live-sessions__facts">
                    <li>
                      <strong className="live-sessions__fact-value">{active.nextTime}</strong>
                      <span className="live-sessions__fact-label">
                        {active.timezone}
                      </span>
                    </li>
                    {active.duration ? (
                      <li>
                        <strong className="live-sessions__fact-value">{active.duration}</strong>
                        <span className="live-sessions__fact-label">
                          Duration
                        </span>
                      </li>
                    ) : null}
                    {active.spotsLeft === undefined ? null : (
                      <li>
                        <strong className="live-sessions__fact-value">{active.spotsLeft}</strong>
                        <span className="live-sessions__fact-label">
                          Spots left
                        </span>
                      </li>
                    )}
                  </ul>
                  <div className="live-sessions__actions">
                    <button
                      type="button"
                      onClick={() => setSelected(active)}
                      className="live-sessions__register rd-btn rd-btn--dark rd-btn--sm"
                    >
                      <span className="rd-btn__label">Register now</span>
                      <ArrowChip />
                    </button>
                    <Link
                      href="/events"
                      className="live-sessions__link"
                    >
                      View all sessions <ArrowRight className="live-sessions__icon" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="live-sessions__controls">
            <div className="live-sessions__dots">
              {sessions.map((event, position) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => goTo(position)}
                  aria-label={`Go to ${event.title}`}
                  className="live-sessions__dot"
                >
                  <span
                    className="live-sessions__dot-fill"
                    style={{ transform: `scaleX(${+(position === index)})` }}
                  />
                </button>
              ))}
            </div>
            <div className="live-sessions__arrows">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => go(-1)}
                disabled={index === 0}
                aria-label="Previous session"
                className="live-sessions__arrow-button"
              >
                <ChevronLeft className="live-sessions__arrow-icon" />
              </Button>
              <span className="live-sessions__arrows-divider" />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => go(1)}
                disabled={index === total - 1}
                aria-label="Next session"
                className="live-sessions__arrow-button"
              >
                <ChevronRight className="live-sessions__arrow-icon" />
              </Button>
            </div>
          </div>
        </div>
      </section>
      <ConnectRegistrationDialog
        event={selected ?? undefined}
        events={dialogEvents}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
