"use client";

/*
 * Chapter 03: a typical Tuesday, hour by hour (data/home/tuesday.ts). Desktop: a sticky
 * photo stage with a clock that scrubs through the day while the hours scroll past.
 * Mobile: stacked hour cards under a sticky clock pill. The clock and active hour come
 * from the same ScrollTriggers, so the stage, the clock and the copy never disagree.
 */

import { ChapterCta } from "@/components/home/story/ChapterCta";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ChapterShell, withAccent } from "@/components/home/story/ChapterShell";
import { Fact } from "@/components/home/story/Fact";
import { tuesdayHours } from "@/data/home/tuesday";
import { useScrollScene } from "@/lib/motion";
import { usePersona } from "@/lib/persona";
import { cn } from "@/lib/utils";

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function formatClock(minutes: number) {
  const total = Math.round(minutes);
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { time: `${h12}:${String(m).padStart(2, "0")}`, meridiem: h < 12 ? "am" : "pm" };
}

const hourMinutes = tuesdayHours.map((hour) => toMinutes(hour.time));
const firstClock = formatClock(hourMinutes[0]);

export function ATuesday() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { stage } = usePersona();

  useScrollScene(rootRef, ({ gsap, ScrollTrigger }) => {
    const root = rootRef.current;
    if (!root) return;
    const blocks = Array.from(root.querySelectorAll<HTMLElement>("[data-hour-index]"));
    const clocks = Array.from(root.querySelectorAll<HTMLElement>("[data-tuesday-clock]"));
    const meridiems = Array.from(root.querySelectorAll<HTMLElement>("[data-tuesday-meridiem]"));
    const fill = root.querySelector<HTMLElement>("[data-tuesday-fill]");

    const writeClock = (minutes: number) => {
      const { time, meridiem } = formatClock(minutes);
      clocks.forEach((el) => {
        if (el.textContent !== time) el.textContent = time;
      });
      meridiems.forEach((el) => {
        if (el.textContent !== meridiem) el.textContent = meridiem;
      });
    };

    blocks.forEach((block, index) => {
      const from = hourMinutes[index];
      const to = hourMinutes[index + 1] ?? from;
      ScrollTrigger.create({
        trigger: block,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => {
          if (self.isActive) setActive(index);
        },
        onUpdate: (self) => writeClock(from + (to - from) * self.progress),
      });
    });

    const list = root.querySelector<HTMLElement>(".tuesday__hours");
    if (fill && list) {
      gsap.fromTo(
        fill,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 55%", end: "bottom 55%", scrub: true },
        },
      );
    }
    return () => writeClock(hourMinutes[0]);
  });

  return (
    <ChapterShell
      id="tuesday"
      title={withAccent("A typical Tuesday at Masters' Union.", "Tuesday")}
      lede={`${tuesdayHours.length} moments from one ordinary day. Scroll through it: none of them happen at a normal college.`}
    >
      <div ref={rootRef} className="tuesday">
        <div className="tuesday__pill" aria-hidden>
          <span className="tuesday__pill-dot" />
          Tuesday
          <span className="tuesday__pill-time">
            <span data-tuesday-clock>{firstClock.time}</span> <span data-tuesday-meridiem>{firstClock.meridiem}</span>
          </span>
        </div>

        <div className="tuesday__stage" aria-hidden>
          <div className="tuesday__frames">
            {tuesdayHours.map((hour, index) => (
              <img
                key={hour.id}
                src={hour.image}
                alt=""
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
                className={cn("tuesday__frame", index <= active ? "tuesday__frame--shown" : "tuesday__frame--hidden")}
                style={{ zIndex: index + 1 }}
              />
            ))}
            <div className="tuesday__frame-shade" />
            <div className="tuesday__clock">
              <span className="tuesday__clock-day">Tuesday</span>
              <span className="tuesday__clock-time">
                <span data-tuesday-clock>{firstClock.time}</span>
                <span className="tuesday__clock-meridiem" data-tuesday-meridiem>
                  {firstClock.meridiem}
                </span>
              </span>
              <span className="tuesday__clock-kicker">{tuesdayHours[active].kicker}</span>
            </div>
          </div>
          <div className="tuesday__timeline">
            <div className="tuesday__timeline-track">
              <div className="tuesday__timeline-fill" data-tuesday-fill />
            </div>
            <ol className="tuesday__ticks">
              {tuesdayHours.map((hour, index) => (
                <li key={hour.id} className={cn("tuesday__tick", index === active && "tuesday__tick--active")}>
                  {formatClock(hourMinutes[index]).time}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ol className="tuesday__hours">
          {tuesdayHours.map((hour, index) => {
            const clock = formatClock(hourMinutes[index]);
            const forYou = !!stage && !!hour.stages?.includes(stage);
            return (
              <li
                key={hour.id}
                data-hour-index={index}
                className={cn("tuesday__hour", index === active && "tuesday__hour--active")}
              >
                <img src={hour.image} alt={hour.imageAlt} loading="lazy" decoding="async" className="tuesday__hour-image" />
                <p className="tuesday__time">
                  <time dateTime={hour.time}>
                    {clock.time} {clock.meridiem}
                  </time>
                  <span className="tuesday__kicker">{hour.kicker}</span>
                  {forYou && <span className="story-tag tuesday__for-you">For you</span>}
                </p>
                <h3 className="tuesday__title">{withAccent(hour.title, hour.accent)}</h3>
                <p className="tuesday__body">{hour.body}</p>
                {hour.facts.length > 0 && (
                  <div className="story-facts tuesday__facts">
                    {hour.facts.map((key) => (
                      <Fact key={key} k={key} size="sm" countUp />
                    ))}
                  </div>
                )}
                {hour.link && (
                  <a
                    href={hour.link.href}
                    target={hour.link.external ? "_blank" : undefined}
                    rel={hour.link.external ? "noreferrer" : undefined}
                    className="tuesday__link"
                  >
                    {hour.link.label}
                    <ArrowUpRight className="tuesday__link-icon" aria-hidden />
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <ChapterCta
        context="tuesday"
        line={withAccent("And on Wednesday, you do it again. Want this to be your week?", "your week?")}
        secondary={{ label: "See a day in the life", href: "/experience-mastersunion", cta: "tuesday-day-in-life" }}
      />
    </ChapterShell>
  );
}
