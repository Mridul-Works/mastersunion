'use client';

// "Faculty Model": 40 / 30 / 30 split of who teaches, ported from the Masters'
// Union staging homepage (section.modalmaster.new). Desktop: the section is
// taller than the screen and its content sticks while you scroll; each third of
// that scroll lights up the next figure on the left, swaps the six faculty
// cards on the right and fills the line behind the figures. Below 1024px there
// is no sticking: each figure is followed by its own sideways row of cards.
import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FACULTY_GROUPS, FACULTY_URL } from "@/data/home/faculty-model";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const order = (n: number) => ({ "--order": n }) as CSSProperties;

function Arrow({ clone }: { clone?: boolean }) {
  return (
    <svg className={`faculty-model__arrow${clone ? " faculty-model__arrow--clone" : ""}`} width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" focusable="false">
      <path d="M16.0831 5.06611L3.4375 17.6676L4.32808 18.5625L16.9737 5.96104L16.0831 5.06611Z" fill="currentColor" />
      <path
        d="M17.2247 15.8021C14.6247 12.4931 14.4228 7.76954 16.846 4.32159C16.7955 4.27107 17.6412 5.16779 17.6285 5.15516C14.2335 7.52957 9.50055 7.31486 6.24431 4.71311L7.39283 3.4375C9.75297 6.17818 14.1073 6.25395 16.9596 4.19529C16.947 4.19529 17.8052 5.06675 17.7421 5.02886C15.3189 7.6685 15.5965 12.4047 18.5625 14.4886L17.212 15.8147L17.2247 15.8021Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function FacultyModel() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Desktop only: scroll position inside the tall section picks the group and
  // fills the line (--faculty-progress, 0 to 1).
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const last = FACULTY_GROUPS.length - 1;
      gsap.matchMedia().add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            root.style.setProperty("--faculty-progress", self.progress.toFixed(4));
            setActive(Math.min(last, Math.floor(self.progress * FACULTY_GROUPS.length)));
          },
        });
        return () => {
          root.style.removeProperty("--faculty-progress");
          setActive(0);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="faculty" className="faculty-model" aria-labelledby="faculty-model-title" data-header-tone="dark">
      <div className="faculty-model__inner">
        <div className="faculty-model__head">
          <h2 id="faculty-model-title" className="faculty-model__title">
            Faculty Model
            <br className="faculty-model__break" /> at <span className="faculty-model__title-accent">Masters&rsquo; Union University</span>
          </h2>
          <a className="faculty-model__cta" href={FACULTY_URL}>
            View Faculty
            <span className="faculty-model__arrows">
              <Arrow />
              <Arrow clone />
            </span>
          </a>
        </div>

        <div className="faculty-model__body">
          <div className="faculty-model__stats">
            <div className="faculty-model__line" aria-hidden="true">
              <span className="faculty-model__line-fill" />
            </div>
            {FACULTY_GROUPS.map((group, i) => (
              <div key={group.id} className={`faculty-model__stat${i === active ? " is-active" : ""}`} style={order(i * 2 + 1)}>
                <p className="faculty-model__figure" aria-hidden="true">
                  {group.share}
                </p>
                <div className="faculty-model__stat-text">
                  <span className="faculty-model__percent" aria-hidden="true">
                    %
                  </span>
                  <h3 className="faculty-model__stat-title">
                    <span className="faculty-model__visually-hidden">{group.share}% </span>
                    {group.title}
                  </h3>
                  <p className="faculty-model__stat-note">{group.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="faculty-model__panels">
            {FACULTY_GROUPS.map((group, i) => (
              <ul key={group.id} role="list" className={`faculty-model__panel faculty-model__panel--${group.id}${i === active ? " is-active" : ""}`} aria-label={group.title} style={order(i * 2 + 2)}>
                {group.people.map((person) => (
                  <li key={person.name} className="faculty-model__card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="faculty-model__photo" src={person.photo} alt="" width={480} height={282} loading="lazy" decoding="async" />
                    <div className="faculty-model__card-body">
                      <div className="faculty-model__person">
                        <p className="faculty-model__name">{person.name}</p>
                        <p className="faculty-model__role">{person.role}</p>
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="faculty-model__logo" src={person.logo} alt={person.org} width={600} height={105} loading="lazy" decoding="async" />
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
