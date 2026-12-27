'use client';

// "Six ways in": the programme doors. Ported from
// masters-union-website.vercel.app #doors (Doors.astro and its script).
// A sideways photo strip, a heading, six tabs and one panel per tab: a photo
// card with a caption, joined on desktop by two blobs to a scrolling list of
// programmes with Apply links. Changing tab cross-fades the panels and the
// blobs pull apart and rejoin. Below 1024px the panel stacks and the tab bar
// sticks under the site header. Reduced motion: tabs switch instantly, nothing
// animates.
import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DOORS, DOORS_DEADLINE, DOORS_STRIP } from "@/data/home/doors";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");
const focusStyle = (focus: string) => ({ "--focus": focus }) as CSSProperties;

// The blob that joins the two cards, drawn in an 88 x 56 box. `tip` is how far
// it reaches from the left card (0 to 88), `neck` its half thickness, `spread`
// how far it has flared open against the right card (0 to 1).
const BRIDGE_W = 88;
const BRIDGE_H = 56;
const BRIDGE_MID = BRIDGE_H / 2;
const BRIDGE_SHOULDER = 24;
const KAPPA = 0.552;
const BRIDGE_JOINED = { tip: 88, neck: 6, spread: 1 };
const BRIDGE_APART = { tip: 0, neck: 4.5, spread: 0 };
const r2 = (n: number) => Math.round(n * 100) / 100;

function bridgePath(tipIn: number, neck: number, spread: number) {
  const tip = Math.max(0, Math.min(BRIDGE_W, tipIn));
  const joined = tip >= 87.99 && spread > 0;
  const half = Math.max(0, Math.min(neck, tip / 2.6));
  const shoulder = Math.max(0, Math.min(BRIDGE_SHOULDER, tip - half));
  const top = BRIDGE_MID - half;
  const bottom = BRIDGE_MID + half;
  const m = Math.min(1, tip / 44);
  const edge = (BRIDGE_MID - half) * (1 - m * m * (3 - 2 * m));
  let d = `M-0.75 ${r2(edge)}L0 ${r2(edge)}C${r2(shoulder * 0.55)} ${r2(edge)} ${r2(shoulder * 0.45)} ${r2(top)} ${r2(shoulder)} ${r2(top)}`;
  if (joined) {
    const s = Math.min(1, spread);
    const flare = BRIDGE_SHOULDER * s;
    const far = (BRIDGE_MID - half) * (1 - s);
    d += `L${r2(BRIDGE_W - flare)} ${r2(top)}C${r2(BRIDGE_W - flare * 0.45)} ${r2(top)} ${r2(BRIDGE_W - flare * 0.55)} ${r2(far)} ${BRIDGE_W} ${r2(far)}`;
    d += `L88.75 ${r2(far)}L88.75 ${r2(BRIDGE_H - far)}L${BRIDGE_W} ${r2(BRIDGE_H - far)}`;
    d += `C${r2(BRIDGE_W - flare * 0.55)} ${r2(BRIDGE_H - far)} ${r2(BRIDGE_W - flare * 0.45)} ${r2(bottom)} ${r2(BRIDGE_W - flare)} ${r2(bottom)}`;
  } else {
    const round = Math.max(0, Math.min(half, BRIDGE_W - tip, tip - shoulder));
    const flat = tip - round;
    d += `L${r2(flat)} ${r2(top)}C${r2(flat + round * KAPPA)} ${r2(top)} ${r2(tip)} ${r2(BRIDGE_MID - half * KAPPA)} ${r2(tip)} ${BRIDGE_MID}`;
    d += `C${r2(tip)} ${r2(BRIDGE_MID + half * KAPPA)} ${r2(flat + round * KAPPA)} ${r2(bottom)} ${r2(flat)} ${r2(bottom)}`;
  }
  d += `L${r2(shoulder)} ${r2(bottom)}C${r2(shoulder * 0.45)} ${r2(bottom)} ${r2(shoulder * 0.55)} ${r2(BRIDGE_H - edge)} 0 ${r2(BRIDGE_H - edge)}L-0.75 ${r2(BRIDGE_H - edge)}Z`;
  return d;
}

const BRIDGE_PATH = bridgePath(BRIDGE_JOINED.tip, BRIDGE_JOINED.neck, BRIDGE_JOINED.spread);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

// Scroll state of a programme list: the fades at its ends and the step button.
function updateList(list: HTMLElement) {
  const box = list.parentElement;
  if (!box) return;
  const max = list.scrollHeight - list.clientHeight;
  const scrolls = max > 1;
  box.classList.toggle("has-scroll", scrolls);
  box.classList.toggle("at-top", list.scrollTop <= 1);
  box.classList.toggle("at-bottom", list.scrollTop >= max - 1);
  // The arrow button steps down the list, then turns to lead back to the top.
  box.querySelector(".doors-panel__step")?.setAttribute("aria-label", scrolls && list.scrollTop >= max - 1 ? "Back to the first programmes" : "Show more programmes");
}

// Desktop: the list does not scroll with the wheel (the page keeps moving), so
// this button moves it. One step is most of a card; at the end it goes back up.
function stepList(button: HTMLElement) {
  const list = button.parentElement?.querySelector<HTMLElement>(".doors-panel__list-wrap");
  if (!list) return;
  const max = list.scrollHeight - list.clientHeight;
  const top = list.scrollTop >= max - 1 ? 0 : Math.min(max, list.scrollTop + list.clientHeight * 0.75);
  list.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
}

function ApplyArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function Doors() {
  const rootRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // The panel that is fading out under the new one, or null.
  const [leaving, setLeaving] = useState<number | null>(null);

  const stickyTop = useRef(-1);
  const bridge = useRef({ ...BRIDGE_JOINED });
  const bridgeTl = useRef<gsap.core.Timeline | null>(null);
  const bridgeIntro = useRef<ScrollTrigger | null>(null);
  const switchTl = useRef<gsap.core.Timeline | null>(null);
  const rowsIntro = useRef<gsap.core.Tween | null>(null);
  const mediaIntro = useRef<gsap.core.Tween | null>(null);

  const drawBridge = () => {
    const d = bridgePath(bridge.current.tip, bridge.current.neck, bridge.current.spread);
    rootRef.current?.querySelectorAll(".doors__shape path").forEach((path) => path.setAttribute("d", d));
  };

  // Blobs: pull back from the list card, then reach across and flare open.
  // `intro` starts from fully apart (first time the stage scrolls into view).
  const morphBridge = (intro = false) => {
    if (reducedMotion() || !isDesktop()) return;
    bridgeTl.current?.kill();
    if (intro) Object.assign(bridge.current, BRIDGE_APART);
    const tl = gsap.timeline({ delay: intro ? 0.3 : 0, onUpdate: drawBridge, onComplete: () => (bridgeTl.current = null) });
    let at = 0;
    if (!intro) {
      tl.to(bridge.current, { spread: 0, duration: 0.14, ease: "power2.in" }, 0).to(bridge.current, { tip: 12, neck: 4.5, duration: 0.18, ease: "power2.in" }, 0.14);
      at = 0.32;
    }
    tl.to(bridge.current, { tip: 88, neck: 5, duration: 0.42, ease: "power3.inOut" }, at).to(bridge.current, { spread: 1, neck: 6, duration: 0.4, ease: "expo.out" }, at + 0.42);
    bridgeTl.current = tl;
  };

  const resetBridge = () => {
    bridgeTl.current?.kill();
    bridgeTl.current = null;
    Object.assign(bridge.current, BRIDGE_JOINED);
    drawBridge();
  };

  // Sticky tab bar (below desktop): sit just under the header pill, and show
  // the dark backing only while the bar is actually stuck.
  const measureBar = () => {
    const root = rootRef.current;
    const bar = barRef.current;
    if (!root || !bar) return;
    if (!window.matchMedia("(max-width: 1023.98px) and (min-height: 500px)").matches) {
      bar.classList.remove("is-stuck");
      return;
    }
    const pill = document.querySelector("[data-pill]");
    if (pill) {
      const top = Math.round(pill.getBoundingClientRect().bottom + 6);
      if (top > 0 && top < 240 && top !== stickyTop.current) {
        stickyTop.current = top;
        root.style.setProperty("--doors-sticky-top", `${top}px`);
      }
    }
    const style = getComputedStyle(bar);
    const rect = bar.getBoundingClientRect();
    const stickAt = stickyTop.current >= 0 ? stickyTop.current : parseFloat(style.top) || 0;
    const natural = sentinelRef.current ? sentinelRef.current.getBoundingClientRect().top + (parseFloat(style.marginTop) || 0) : rect.top;
    bar.classList.toggle("is-stuck", natural < stickAt - 0.5 && rect.bottom > 0);
    root.style.setProperty("--doors-bar-h", `${Math.round(rect.height)}px`);
  };

  // Changing tab while the bar is stuck: bring the top of the stage back under it.
  const scrollStageIntoView = () => {
    const bar = barRef.current;
    const stage = stageRef.current;
    if (!bar || !stage) return;
    measureBar();
    if (!bar.classList.contains("is-stuck")) return;
    const dist = stage.getBoundingClientRect().top - (bar.getBoundingClientRect().bottom + 12);
    if (dist > -4) return;
    window.scrollTo({ top: window.scrollY + dist, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const centreTab = (tab: HTMLElement | null) => {
    const tabs = tabsRef.current;
    if (!tabs || !tab || tabs.scrollWidth <= tabs.clientWidth + 1) return;
    const left = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
    tabs.scrollTo({ left, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const select = (index: number, focus = false) => {
    const tab = tabRefs.current[index];
    if (focus) tab?.focus({ preventScroll: true });
    centreTab(tab);
    if (index === active) return;
    scrollStageIntoView();
    // Finish anything still running so the outgoing panel is in its end state.
    switchTl.current?.progress(1).kill();
    switchTl.current = null;
    [rowsIntro, mediaIntro].forEach((intro) => {
      if (!intro.current) return;
      intro.current.scrollTrigger?.kill();
      intro.current.progress(1).kill();
      intro.current = null;
    });
    bridgeIntro.current?.kill();
    bridgeIntro.current = null;
    setLeaving(reducedMotion() ? null : active);
    setActive(index);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = DOORS.length - 1;
    let next = -1;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next < 0) return;
    event.preventDefault();
    select(next, true);
  };

  // Set-up: tab overflow fades, sticky bar, list scroll state, scroll reveals.
  useGSAP(
    () => {
      const root = rootRef.current;
      const tabs = tabsRef.current;
      const stage = stageRef.current;
      if (!root || !tabs || !stage) return;
      const q = gsap.utils.selector(root);
      const cleanups: (() => void)[] = [];
      const listen = <T extends EventTarget>(target: T, type: string, fn: EventListener, options?: AddEventListenerOptions) => {
        target.addEventListener(type, fn, options);
        cleanups.push(() => target.removeEventListener(type, fn, options));
      };

      // Tabs: fade the edge that has more to scroll to.
      const updateTabs = () => {
        const max = tabs.scrollWidth - tabs.clientWidth;
        tabs.classList.toggle("is-overflowing", max > 1);
        tabs.classList.toggle("at-start", tabs.scrollLeft <= 1);
        tabs.classList.toggle("at-end", tabs.scrollLeft >= max - 1);
      };
      listen(tabs, "scroll", updateTabs, { passive: true });
      const tabsResize = new ResizeObserver(updateTabs);
      tabsResize.observe(tabs);
      cleanups.push(() => tabsResize.disconnect());
      updateTabs();

      // Sticky bar: re-measure for a short while after each scroll or resize,
      // only while the section is on screen (the header pill moves as it settles).
      let inView = false;
      let looping = false;
      let until = 0;
      let frame = 0;
      const loop = () => {
        measureBar();
        if (performance.now() < until) frame = requestAnimationFrame(loop);
        else looping = false;
      };
      const kick = () => {
        if (!inView) return;
        until = performance.now() + 800;
        if (!looping) {
          looping = true;
          frame = requestAnimationFrame(loop);
        }
      };
      listen(window, "scroll", kick, { passive: true });
      listen(window, "resize", kick, { passive: true });
      const barMq = window.matchMedia("(max-width: 1023.98px) and (min-height: 500px)");
      listen(barMq, "change", () => requestAnimationFrame(measureBar));
      const viewObserver = new IntersectionObserver((entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        requestAnimationFrame(measureBar);
      });
      viewObserver.observe(root);
      cleanups.push(() => {
        viewObserver.disconnect();
        cancelAnimationFrame(frame);
      });

      // Load every panel photo once the section is near, so tabs switch without a blank card.
      const eager = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          root.querySelectorAll<HTMLImageElement>("img[loading='lazy']").forEach((img) => (img.loading = "eager"));
          eager.disconnect();
        },
        { rootMargin: "800px 0px" },
      );
      eager.observe(root);
      cleanups.push(() => eager.disconnect());

      // Programme lists.
      const updateLists = () => (q(".doors-panel:not([hidden]) .doors-panel__list-wrap") as HTMLElement[]).forEach(updateList);
      const desktopMq = window.matchMedia("(min-width: 1024px)");
      listen(window, "resize", updateLists, { passive: true });
      listen(desktopMq, "change", () => {
        updateLists();
        bridgeIntro.current?.kill();
        bridgeIntro.current = null;
        resetBridge();
      });
      updateLists();
      document.fonts?.ready.then(updateLists);

      if (!reducedMotion()) {
        // Scroll reveals.
        gsap.from(q(".doors-strip__item"), {
          autoAlpha: 0,
          y: 24,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          clearProps: "all",
          scrollTrigger: { trigger: q(".doors-strip")[0], start: "top 88%", once: true },
        });
        gsap.from([q(".doors__title")[0], q(".doors__sub")[0]], {
          autoAlpha: 0,
          y: 24,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "all",
          scrollTrigger: { trigger: q(".doors__head")[0], start: "top 85%", once: true },
        });
        gsap.from(barRef.current, {
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: { trigger: barRef.current, start: "top 90%", once: true },
        });
        mediaIntro.current = gsap.from(q(".doors-panel:not([hidden]) .doors-panel__media"), {
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: stage, start: "top 85%", once: true },
        });
        rowsIntro.current = gsap.fromTo(
          q(".doors-panel:not([hidden]) .doors-row"),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06, delay: 0.15, scrollTrigger: { trigger: stage, start: "top 82%", once: true } },
        );

        // Faint halftone texture drifts a little slower than the page.
        gsap.fromTo(q(".doors__texture-img"), { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });

        // Blobs grow across the gap the first time the stage comes into view.
        if (desktopMq.matches) {
          Object.assign(bridge.current, BRIDGE_APART);
          drawBridge();
          bridgeIntro.current = ScrollTrigger.create({
            trigger: stage,
            start: "top 80%",
            once: true,
            onEnter: () => {
              bridgeIntro.current = null;
              morphBridge(true);
            },
          });
        }

        // Desktop with a mouse: the photo strip drifts sideways as the page
        // scrolls, until the visitor scrolls or drags it themselves.
        const strip = q(".doors-strip")[0] as HTMLElement | undefined;
        if (strip) {
          gsap.matchMedia().add("(min-width: 1024px) and (hover: hover) and (pointer: fine)", () => {
            let taken = false;
            const take = () => (taken = true);
            const onWheel = (event: WheelEvent) => {
              if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) take();
            };
            strip.addEventListener("wheel", onWheel, { passive: true });
            strip.addEventListener("pointerdown", take);
            strip.addEventListener("keydown", take);
            const trigger = ScrollTrigger.create({
              trigger: strip,
              start: "top bottom",
              end: "bottom top",
              onUpdate: (self) => {
                if (!taken) strip.scrollLeft = self.progress * (strip.scrollWidth - strip.clientWidth);
              },
            });
            return () => {
              trigger.kill();
              strip.removeEventListener("wheel", onWheel);
              strip.removeEventListener("pointerdown", take);
              strip.removeEventListener("keydown", take);
            };
          });
        }
      }

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: rootRef },
  );

  // Tab change: the new panel fades in over the old one, rows rise in turn.
  useGSAP(
    () => {
      const panel = rootRef.current?.querySelector<HTMLElement>(`#doors-panel-${DOORS[active].id}`);
      if (!panel) return;
      // It may have been faded out as the leaving panel last time.
      gsap.set(panel, { clearProps: "opacity,visibility" });
      const list = panel.querySelector<HTMLElement>(".doors-panel__list-wrap");
      if (list) {
        if (leaving !== null) list.scrollTop = 0;
        updateList(list);
      }
      if (leaving === null) return;
      morphBridge();
      const old = rootRef.current?.querySelector<HTMLElement>(`#doors-panel-${DOORS[leaving].id}`);
      switchTl.current = gsap
        .timeline({
          onComplete: () => {
            switchTl.current = null;
            setLeaving(null);
          },
        })
        .fromTo(panel.querySelector(".doors-panel__media"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power3.out" }, 0)
        .fromTo(panel.querySelectorAll(".doors-row"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.05 }, 0.08);
      // Stacked layout: panels differ in height, so the old one would show below the new one.
      if (old && !isDesktop()) switchTl.current.to(old, { autoAlpha: 0, duration: 0.25, ease: "power2.out" }, 0);
    },
    { dependencies: [active], scope: rootRef },
  );

  return (
    <section ref={rootRef} id="doors" className="doors" aria-labelledby="doors-title" data-header-tone="dark">
      <div className="doors__texture" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="doors__texture-img" src="/assets/doors/halftone-bg.avif" alt="" width={1040} height={650} loading="lazy" decoding="async" />
      </div>

      {/* A scrollable region, so it takes keyboard focus. */}
      <ul role="list" className="doors-strip" aria-label="Life at Masters' Union" tabIndex={0}>
        {DOORS_STRIP.map((photo) => (
          <li key={photo.src} className="doors-strip__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="doors-strip__img" src={photo.src} alt={photo.alt} style={focusStyle(photo.focus)} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>

      <div className="doors__inner">
        <header className="doors__head">
          <h2 id="doors-title" className="doors__title">
            Six ways in. Pick the one that describes you.
          </h2>
          <p className="doors__sub">The programmes that set you up for what&rsquo;s next</p>
        </header>

        <div ref={sentinelRef} className="doors__sentinel" aria-hidden="true" />
        <div ref={barRef} className="doors__bar">
          <div ref={tabsRef} className="doors__tabs">
            <div className="doors__tablist" role="tablist" aria-label="Who are you?">
              {DOORS.map((door, i) => (
                <button
                  key={door.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  id={`doors-tab-${door.id}`}
                  className="doors__tab"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls={`doors-panel-${door.id}`}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(event) => onTabKeyDown(event, i)}
                >
                  {door.tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div ref={stageRef} className="doors__stage">
          <div className="doors__bridge" aria-hidden="true">
            {(["top", "bottom"] as const).map((side) => (
              <div key={side} className={`doors__link doors__link--${side}`}>
                <svg className="doors__shape" viewBox="0 0 88 56" preserveAspectRatio="none" focusable="false">
                  <path d={BRIDGE_PATH} />
                </svg>
              </div>
            ))}
          </div>

          {DOORS.map((door, i) => (
            <div
              key={door.id}
              id={`doors-panel-${door.id}`}
              className={`doors-panel${i === leaving ? " is-leaving" : ""}${i === active && leaving !== null ? " is-entering" : ""}`}
              role="tabpanel"
              aria-labelledby={`doors-tab-${door.id}`}
              tabIndex={0}
              hidden={i !== active && i !== leaving}
              inert={i === leaving}
            >
              <figure className="doors-panel__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="doors-panel__img" src={door.photo.src} alt={door.photo.alt} style={focusStyle(door.photo.focus)} loading="lazy" decoding="async" />
                <figcaption className="doors-panel__caption">
                  <h3 className="doors-panel__title">{door.title}</h3>
                  <p className="doors-panel__desc">{door.desc}</p>
                </figcaption>
              </figure>

              <div className="doors-panel__list-box">
                <div className="doors-panel__list-wrap" role="region" aria-label={door.listLabel} onScroll={(event) => updateList(event.currentTarget)}>
                  <ol role="list" className="doors-panel__list">
                    {door.programmes.map((programme, n) => (
                      <li key={`${programme.name}-${programme.spec ?? ""}`} className="doors-row">
                        <span className="doors-row__num" aria-hidden="true">
                          {pad(n + 1)}
                        </span>
                        <div className="doors-row__body">
                          <p className="doors-row__name">
                            {programme.name}
                            {programme.spec ? (
                              <>
                                {" "}
                                <span className="doors-row__spec">
                                  <span className="doors-row__paren">(</span>
                                  {programme.spec}
                                  <span className="doors-row__paren">)</span>
                                </span>
                              </>
                            ) : null}
                          </p>
                          <p className="doors-row__meta">
                            <span className="doors-row__meta-label">Deadline</span>{" "}
                            <time className="doors-row__date" dateTime={DOORS_DEADLINE.iso}>
                              {DOORS_DEADLINE.label}
                            </time>
                          </p>
                        </div>
                        <a className="doors-row__link" href={door.applyUrl}>
                          <span className="doors-apply">
                            <span className="doors-apply__label">Apply</span>
                            <span className="doors-apply__arrow" aria-hidden="true">
                              <ApplyArrow />
                            </span>
                          </span>
                          <span className="doors__visually-hidden">
                            {" "}
                            to {programme.name}
                            {programme.spec ? ` (${programme.spec})` : ""}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
                <button type="button" className="doors-panel__step" aria-label="Show more programmes" onClick={(event) => stepList(event.currentTarget)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
