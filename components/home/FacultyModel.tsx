'use client';

// "Faculty Model": the 40 / 30 / 30 split of who teaches. Content is from the
// Masters' Union staging homepage (section.modalmaster.new); the staging is
// this site's own. On desktop the section is a pinned stage about four screens
// tall: a giant gradient figure and the group's name on the left, six faculty
// cards on the right, and a ratio bar on top that fills as you scroll. Each
// group's cards fall away and the next group's fly in, with the glow behind
// changing colour. Everything is scrubbed by scroll, so it runs both ways.
// Below 1024px, on portrait screens, or with reduced motion on, nothing is pinned or animated: the
// three groups are stacked, each with its figure and a row of cards.
import { useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FACULTY_GROUPS, FACULTY_URL } from "@/data/home/faculty-model";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// One brand colour per group: energy, ocean, spark.
const TONES = ["energy", "ocean", "spark"] as const;

// Timeline units: how long a group holds, and how long a change takes.
const HOLD = 1;
const MOVE = 1.3;

const pad = (n: number) => String(n).padStart(2, "0");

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

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      // The same query as the staged layout in faculty-model.css.
      gsap.matchMedia().add("(min-width: 1024px) and (min-aspect-ratio: 1/1) and (prefers-reduced-motion: no-preference)", () => {
        const groups = gsap.utils.toArray<HTMLElement>(".faculty-model__group", root);
        const glows = gsap.utils.toArray<HTMLElement>(".faculty-model__glow", root);
        const segments = gsap.utils.toArray<HTMLElement>(".faculty-model__seg", root);
        const fills = gsap.utils.toArray<HTMLElement>(".faculty-model__seg-fill", root);
        const parts = groups.map((group) => ({
          figure: group.querySelector(".faculty-model__figure"),
          copy: group.querySelectorAll(".faculty-model__group-title, .faculty-model__group-note, .faculty-model__index"),
          cards: group.querySelectorAll(".faculty-model__card"),
        }));

        // Group 1 shows; the others wait. (Opacity only, so every group stays
        // readable by screen readers.)
        gsap.set(groups.slice(1), { opacity: 0, pointerEvents: "none" });
        gsap.set(glows.slice(1), { opacity: 0 });
        gsap.set(segments.slice(1), { opacity: 0.4 });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });

        // Ratio bar: each segment fills while its group is on stage.
        const total = groups.length * HOLD + (groups.length - 1) * MOVE;
        fills.forEach((fill, i) => {
          const start = i === 0 ? 0 : i * HOLD + (i - 0.5) * MOVE;
          const end = i === fills.length - 1 ? total : (i + 1) * HOLD + (i + 0.5) * MOVE;
          tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: end - start }, start);
        });

        for (let i = 0; i < groups.length - 1; i += 1) {
          const at = (i + 1) * HOLD + i * MOVE;
          const swap = at + MOVE * 0.45;
          const out = parts[i];
          const next = parts[i + 1];

          // Out: cards tip and fall away, last card first; the figure lifts off.
          // (fromTo with the resting values spelled out, so scrubbing back always lands on them.)
          tl.fromTo(
            out.cards,
            { yPercent: 0, rotation: 0, rotationY: 0, opacity: 1, scale: 1 },
            { yPercent: -45, rotation: (n: number) => (n % 2 ? 6 : -6), opacity: 0, scale: 0.88, duration: MOVE * 0.3, ease: "power2.in", stagger: { each: 0.035, from: "end" }, immediateRender: false },
            at,
          )
            .fromTo(out.figure, { yPercent: 0, opacity: 1, scale: 1 }, { yPercent: -35, opacity: 0, scale: 0.9, duration: MOVE * 0.4, ease: "power2.in", immediateRender: false }, at)
            .fromTo(out.copy, { y: 0, opacity: 1 }, { y: -24, opacity: 0, duration: MOVE * 0.3, ease: "power2.in", stagger: 0.03, immediateRender: false }, at)
            .to(glows[i], { opacity: 0, duration: MOVE, ease: "none" }, at)
            .to(glows[i + 1], { opacity: 1, duration: MOVE, ease: "none" }, at)
            .to(segments[i + 1], { opacity: 1, duration: MOVE * 0.5 }, at)
            .set(groups[i], { opacity: 0, pointerEvents: "none" }, swap)
            .set(groups[i + 1], { opacity: 1, pointerEvents: "auto" }, swap)
            // In: the figure drops in oversized, the cards swing up from below like a dealt hand.
            .fromTo(next.figure, { yPercent: 40, opacity: 0, scale: 1.2 }, { yPercent: 0, opacity: 1, scale: 1, duration: MOVE * 0.5, ease: "power3.out" }, swap)
            .fromTo(next.copy, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: MOVE * 0.4, ease: "power3.out", stagger: 0.05 }, swap + 0.08)
            .fromTo(
              next.cards,
              { yPercent: 70, rotationY: -38, rotation: (n: number) => (n - 2.5) * 5, opacity: 0, scale: 0.8, transformOrigin: "50% 100%" },
              { yPercent: 0, rotationY: 0, rotation: 0, opacity: 1, scale: 1, duration: MOVE * 0.5, ease: "back.out(1.3)", stagger: 0.045 },
              swap + 0.04,
            );
        }
        // First arrival: the first group's card grid rises in once (not scrubbed).
        // It moves the grid, not the cards, so it cannot fight the timeline above.
        gsap.from(groups[0].querySelector(".faculty-model__cards"), {
          y: 80,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 55%", once: true },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="faculty" className="faculty-model" aria-labelledby="faculty-model-title" data-header-tone="dark">
      <div className="faculty-model__sticky">
        <div className="faculty-model__glows" aria-hidden="true">
          {TONES.map((tone) => (
            <span key={tone} className={`faculty-model__glow faculty-model__glow--${tone}`} />
          ))}
        </div>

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

          {/* The split drawn to scale: 40 / 30 / 30. Decorative; the groups below say the same in text. */}
          <div className="faculty-model__ratio" aria-hidden="true">
            {FACULTY_GROUPS.map((group, i) => (
              <div key={group.id} className={`faculty-model__seg faculty-model__seg--${TONES[i]}`} style={{ "--share": group.share } as CSSProperties}>
                <span className="faculty-model__seg-label">
                  <strong>{group.share}%</strong> {group.title}
                </span>
                <span className="faculty-model__seg-track">
                  <span className="faculty-model__seg-fill" />
                </span>
              </div>
            ))}
          </div>

          <div className="faculty-model__groups">
            {FACULTY_GROUPS.map((group, i) => (
              <article key={group.id} className={`faculty-model__group faculty-model__group--${TONES[i]}`} aria-labelledby={`faculty-model-group-${group.id}`}>
                <div className="faculty-model__lead">
                  <p className="faculty-model__figure" aria-hidden="true">
                    {group.share}
                    <span className="faculty-model__percent">%</span>
                  </p>
                  <h3 id={`faculty-model-group-${group.id}`} className="faculty-model__group-title">
                    <span className="faculty-model__visually-hidden">{group.share}% </span>
                    {group.title}
                  </h3>
                  <p className="faculty-model__group-note">{group.note}</p>
                  <p className="faculty-model__index" aria-hidden="true">
                    {pad(i + 1)} / {pad(FACULTY_GROUPS.length)}
                  </p>
                </div>

                <ul role="list" className="faculty-model__cards" aria-label={group.title}>
                  {group.people.map((person) => (
                    <li key={person.name} className="faculty-model__card">
                      <div className="faculty-model__photo-wrap">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="faculty-model__photo" src={person.photo} alt="" width={480} height={282} loading="lazy" decoding="async" />
                      </div>
                      <div className="faculty-model__card-body">
                        <p className="faculty-model__name">{person.name}</p>
                        <p className="faculty-model__role">{person.role}</p>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="faculty-model__logo" src={person.logo} alt={person.org} width={600} height={105} loading="lazy" decoding="async" />
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
