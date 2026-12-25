// Mobile swipe decks, as on mastersunion.org (ported from the v1 branch lib/swipe-deck.ts).
// Below 768px a horizontal card rail becomes a stacked deck with its own prev/next UI.
export const MOBILE_SWIPE_QUERY = `(max-width: 767.98px)`;

const SWIPE_DECK_OPT_OUT_SELECTOR = `[data-swipe-deck="off"], [role="dialog"], [role="tablist"], [role="menu"], [data-native-scroll], nav, header, table, .home-chapter-deck, [data-swipe-deck-ui]`;
const NO_SWIPE_TARGET_SELECTOR = `input, textarea, select, video, audio, iframe, [contenteditable="true"], [data-deck-nodrag]`;
const MAX_DECK_POSITION = 3;

export type SwipeDeckLayout = {
  cards: HTMLElement[];
  skips: HTMLElement[];
};

type DragState = {
  pointerId: number;
  originX: number;
  originY: number;
  startedAt: number;
  dx: number;
  active: boolean;
  card: HTMLElement;
  width: number;
  zoom: number;
};

// Index of `index` relative to `current`, wrapped into [0, count).
function wrapOffset(index: number, current: number, count: number): number {
  return count <= 0 ? 0 : (((index - current) % count) + count) % count;
}

function wrapIndex(current: number, count: number, step: number): number {
  return count <= 0 ? 0 : (((current + step) % count) + count) % count;
}

function swipeDirection(dx: number): 1 | -1 {
  return dx < 0 ? 1 : -1;
}

function tiltDegrees(dx: number, width: number): number {
  const raw = (dx / Math.max(1, width)) * 9;
  return Math.max(-10, Math.min(10, Math.round(raw * 100) / 100));
}

function swipeProgress(dx: number, width: number): number {
  return dx >= 0 ? 0 : Math.min(1, Math.round((-dx / Math.max(1, width * 0.7)) * 1e3) / 1e3);
}

function fitZoom(cardWidth: number, targetWidth: number, cardHeight = 0, maxHeight = Infinity): number {
  if (cardWidth <= 0 || targetWidth <= 0) return 1;
  const heightLimit = cardHeight > 0 && maxHeight > 0 ? maxHeight / cardHeight : Infinity;
  return Math.floor(Math.min(1.5, targetWidth / cardWidth, heightLimit) * 1e3) / 1e3;
}

function zoomHeightBudget(viewportHeight: number): number {
  return Math.round(Math.min(320, viewportHeight * 0.46) * 1.2);
}

function defaultTargetWidth(hostWidth: number): number {
  return Math.round(Math.min(hostWidth * 0.78, 300));
}

function textFitTargetWidth(hostWidth: number): number {
  return Math.round(Math.min(hostWidth * 0.82, 340));
}

function isCommittedSwipe(dx: number, elapsedMs: number, width: number): boolean {
  const distance = Math.abs(dx);
  if (distance > width * 0.25) return true;
  const speed = distance / Math.max(1, elapsedMs);
  return distance > 36 && speed > 0.45;
}

// Children that are decoration or spacing rather than content.
function isEmptySlot(element: HTMLElement): boolean {
  if (element.hasAttribute(`data-swipe-deck-ui`)) return true;
  return (
    element.childElementCount === 0 &&
    !(element.textContent ?? ``).trim() &&
    !/^(IMG|VIDEO|PICTURE|SVG|IFRAME|CANVAS)$/i.test(element.tagName)
  );
}

function elementChildren(parent: Element): HTMLElement[] {
  return Array.from(parent.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
}

function isLaidOut(element: HTMLElement): boolean {
  const style = getComputedStyle(element);
  return style.display !== `none` && style.position !== `absolute` && style.position !== `fixed`;
}

// Descends through up to two levels of single-child wrappers to find the row that holds the cards.
function findDeckTrack(host: HTMLElement): HTMLElement {
  let track = host;
  for (let depth = 0; depth < 2; depth += 1) {
    const visibleChildren = elementChildren(track).filter((child) => !isEmptySlot(child) && isLaidOut(child));
    const onlyChild = visibleChildren.length === 1 ? visibleChildren[0] : undefined;
    if (onlyChild && onlyChild.children.length >= 2) track = onlyChild;
    else break;
  }
  return track;
}

function isTransparentColor(color: string): boolean {
  if (!color || color === `transparent`) return true;
  const toAlpha = (value: string) =>
    value.endsWith(`%`) ? Number.parseFloat(value) / 100 : Number.parseFloat(value);
  const slashMatch = color.match(/\/\s*([\d.]+%?)\s*\)\s*$/);
  if (slashMatch) return toAlpha(slashMatch[1]) < 0.9;
  const rgbaMatch = color.match(/^rgba?\(([^)]+)\)/);
  if (!rgbaMatch) return false;
  const parts = rgbaMatch[1].split(/[ ,]+/).filter(Boolean);
  return parts.length >= 4 && toAlpha(parts[3]) < 0.9;
}

function resolveBackground(host: HTMLElement): string {
  for (let node: Element | null = host; node; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (!isTransparentColor(color)) return color;
  }
  return `var(--background)`;
}

function detectDeckLayout(host: HTMLElement, track: HTMLElement, requireAlignment: boolean): SwipeDeckLayout | null {
  const minCardWidth = host.clientWidth * 0.35;
  const cards: HTMLElement[] = [];
  const skips: HTMLElement[] = [];
  for (const child of elementChildren(track)) {
    if (child.hasAttribute(`data-swipe-deck-ui`) || !isLaidOut(child)) continue;
    if (isEmptySlot(child) || child.offsetWidth < 4) skips.push(child);
    else if (child.offsetWidth >= minCardWidth && child.offsetHeight >= 80) cards.push(child);
    else skips.push(child);
  }
  if (cards.length < 2 || cards.length < (cards.length + skips.length) * 0.6) return null;
  if (requireAlignment) {
    const first = cards[0].getBoundingClientRect();
    const second = cards[1].getBoundingClientRect();
    if (Math.abs(second.left - first.left) < 20) return null;
  }
  return { cards, skips };
}

function isScrollRail(element: HTMLElement): boolean {
  if (element.clientWidth < 200 || element.scrollWidth <= element.clientWidth + 24) return false;
  const overflowX = getComputedStyle(element).overflowX;
  return overflowX === `auto` || overflowX === `scroll`;
}

function createDeckButton(label: string, path: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement(`button`);
  button.type = `button`;
  button.className = `swipe-deck-btn`;
  button.setAttribute(`aria-label`, label);
  button.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  button.addEventListener(`click`, onClick);
  return button;
}

export class SwipeDeck {
  readonly host: HTMLElement;
  readonly track: HTMLElement;
  private cards: HTMLElement[];
  private skips: HTMLElement[];
  private current = 0;
  private readonly flying = new Set<HTMLElement>();
  private drag: DragState | null = null;
  private suppressClickUntil = 0;
  private ui: HTMLElement | null = null;
  private counter: HTMLElement | null = null;
  private observer: MutationObserver | null = null;
  private sizeObserver: ResizeObserver | null = null;
  private timers: number[] = [];
  private hiddenArrows: HTMLElement[] = [];
  private baseWidth = 0;
  private targetWidth = 0;
  private swipeToken = 0;
  private textFit = false;

  constructor(host: HTMLElement, track: HTMLElement, layout: SwipeDeckLayout) {
    this.host = host;
    this.track = track;
    this.cards = layout.cards;
    this.skips = layout.skips;
  }

  get count(): number {
    return this.cards.length;
  }

  mount(): void {
    this.textFit = this.host.closest(`[data-deck-fit]`)?.getAttribute(`data-deck-fit`) === `text`;
    this.targetWidth = this.textFit
      ? textFitTargetWidth(this.host.clientWidth)
      : defaultTargetWidth(this.host.clientWidth);
    if (this.textFit) this.track.setAttribute(`data-deck-text`, ``);
    for (const card of this.cards) this.sizeCard(card, card.offsetWidth);
    this.track.style.setProperty(`--deck-bg`, resolveBackground(this.host));
    this.baseWidth = this.cards[0]?.offsetWidth ?? 0;
    this.host.setAttribute(`data-swipe-deck-host`, ``);
    this.track.setAttribute(`data-swipe-deck-track`, ``);
    this.host.scrollLeft = 0;
    this.applyRoles();
    this.track.addEventListener(`pointerdown`, this.onDown);
    this.track.addEventListener(`pointermove`, this.onMove, { passive: false });
    this.track.addEventListener(`pointerup`, this.onUp);
    this.track.addEventListener(`pointercancel`, this.onCancel);
    this.track.addEventListener(`click`, this.onClick, true);
    this.track.addEventListener(`dragstart`, this.onDragStart);

    this.host.scrollBy = (optionsOrX?: number | ScrollToOptions) => {
      const delta = typeof optionsOrX === `number` ? optionsOrX : (optionsOrX?.left ?? 0);
      if (delta > 0) this.next();
      else if (delta < 0) this.prev();
    };
    this.buildUi();
    this.render();
    this.sizeObserver = new ResizeObserver(() => {
      if (this.textFit) return;
      for (const card of this.cards) {
        const cardWidth = Number.parseFloat(card.style.getPropertyValue(`--deck-w`));
        const currentZoom = Number.parseFloat(card.style.getPropertyValue(`--deck-zoom`));
        const zoom = fitZoom(cardWidth, this.targetWidth, card.offsetHeight, zoomHeightBudget(window.innerHeight));
        if (Number.isFinite(currentZoom) && zoom < currentZoom) card.style.setProperty(`--deck-zoom`, String(zoom));
      }
    });
    for (const card of this.cards) this.sizeObserver.observe(card);
    this.observer = new MutationObserver(() => this.refresh());
    this.observer.observe(this.track, { childList: true });
  }

  destroy(): void {
    this.observer?.disconnect();
    this.sizeObserver?.disconnect();
    for (const timer of this.timers) window.clearTimeout(timer);
    this.track.removeEventListener(`pointerdown`, this.onDown);
    this.track.removeEventListener(`pointermove`, this.onMove);
    this.track.removeEventListener(`pointerup`, this.onUp);
    this.track.removeEventListener(`pointercancel`, this.onCancel);
    this.track.removeEventListener(`click`, this.onClick, true);
    this.track.removeEventListener(`dragstart`, this.onDragStart);
    Reflect.deleteProperty(this.host, `scrollBy`);
    this.host.removeAttribute(`data-swipe-deck-host`);
    this.track.removeAttribute(`data-swipe-deck-track`);
    this.track.removeAttribute(`data-deck-text`);
    this.track.removeAttribute(`data-deck-live`);
    this.track.style.removeProperty(`--deck-progress`);
    this.track.style.removeProperty(`--deck-bg`);
    for (const card of [...this.cards, ...this.skips]) this.clearCard(card);
    for (const arrow of this.hiddenArrows) arrow.removeAttribute(`data-deck-hidden-arrow`);
    this.ui?.remove();
  }

  next(): void {
    this.go(1);
  }

  prev(): void {
    this.go(-1);
  }

  private go(step: 1 | -1): void {
    const count = this.count;
    const outgoing = this.cards[this.current];
    if (count < 2 || !outgoing) return;
    this.settle();
    const token = ++this.swipeToken;
    const nextIndex = wrapIndex(this.current, count, step);
    this.track.removeAttribute(`data-deck-live`);
    this.track.style.removeProperty(`--deck-progress`);
    outgoing.removeAttribute(`data-deck-dragging`);
    if (step === 1) {
      outgoing.setAttribute(`data-deck-pos`, `out`);
      this.flying.add(outgoing);
    } else {
      const incoming = this.cards[nextIndex];
      if (incoming && incoming !== outgoing) {
        incoming.setAttribute(`data-deck-instant`, ``);
        incoming.setAttribute(`data-deck-pos`, `in`);
        void incoming.offsetWidth;
        incoming.removeAttribute(`data-deck-instant`);
      }
      outgoing.style.removeProperty(`--deck-dx`);
      outgoing.style.removeProperty(`--deck-tilt`);
    }
    this.current = nextIndex;
    this.render();
    this.timers.push(
      window.setTimeout(() => {
        if (token === this.swipeToken) this.settle();
      }, 460),
    );
  }

  private settle(): void {
    if (this.flying.size === 0) return;
    const flown = [...this.flying];
    for (const card of flown) {
      card.setAttribute(`data-deck-instant`, ``);
      card.style.removeProperty(`--deck-dx`);
      card.style.removeProperty(`--deck-tilt`);
    }
    this.flying.clear();
    this.render();
    void this.track.offsetWidth;
    for (const card of flown) card.removeAttribute(`data-deck-instant`);
  }

  private sizeCard(card: HTMLElement, width: number): void {
    if (isTransparentColor(getComputedStyle(card).backgroundColor)) card.setAttribute(`data-deck-fill`, ``);
    if (width <= 0) return;
    if (this.textFit) {
      card.style.setProperty(`--deck-w`, `${this.targetWidth}px`);
      card.style.setProperty(`--deck-zoom`, `1`);
      return;
    }
    card.style.setProperty(`--deck-w`, `${width}px`);
    card.style.setProperty(
      `--deck-zoom`,
      String(fitZoom(width, this.targetWidth, card.offsetHeight, zoomHeightBudget(window.innerHeight))),
    );
  }

  private render(): void {
    const count = this.count;
    this.cards.forEach((card, index) => {
      const offset = wrapOffset(index, this.current, count);
      card.inert = offset !== 0;
      if (!this.flying.has(card)) card.setAttribute(`data-deck-pos`, String(Math.min(offset, MAX_DECK_POSITION)));
    });
    if (this.counter) {
      const pad = (value: number) => String(value).padStart(2, `0`);
      this.counter.textContent = `${pad(this.current + 1)} / ${pad(count)}`;
    }
  }

  private applyRoles(): void {
    for (const card of this.cards) {
      card.setAttribute(`data-deck-card`, ``);
      card.removeAttribute(`data-deck-skip`);
    }
    for (const skip of this.skips) {
      skip.setAttribute(`data-deck-skip`, ``);
      skip.removeAttribute(`data-deck-card`);
    }
  }

  private clearCard(card: HTMLElement): void {
    card.removeAttribute(`data-deck-card`);
    card.removeAttribute(`data-deck-skip`);
    card.removeAttribute(`data-deck-pos`);
    card.removeAttribute(`data-deck-dragging`);
    card.removeAttribute(`data-deck-instant`);
    card.removeAttribute(`data-deck-fill`);
    for (const property of [`--deck-dx`, `--deck-tilt`, `--deck-w`, `--deck-zoom`]) {
      card.style.removeProperty(property);
    }
    card.inert = false;
  }

  private refresh(): void {
    const known = new Set<HTMLElement>([...this.cards, ...this.skips]);
    const children = elementChildren(this.track).filter((child) => !child.hasAttribute(`data-swipe-deck-ui`));
    for (const element of known) {
      if (!children.includes(element)) this.clearCard(element);
    }
    const cards: HTMLElement[] = [];
    const skips: HTMLElement[] = [];
    for (const child of children) {
      if (child.hasAttribute(`data-deck-skip`) || isEmptySlot(child)) {
        skips.push(child);
      } else if (!child.hasAttribute(`data-deck-card`) && !isLaidOut(child)) {
        continue;
      } else {
        if (!child.style.getPropertyValue(`--deck-w`)) this.sizeCard(child, this.baseWidth);
        cards.push(child);
      }
    }
    this.cards = cards;
    this.skips = skips;
    if (this.current >= cards.length) this.current = 0;
    this.applyRoles();
    this.render();
    this.sizeObserver?.disconnect();
    for (const card of this.cards) this.sizeObserver?.observe(card);
    if (this.ui) this.ui.hidden = cards.length < 2;
  }

  private buildUi(): void {
    const ui = document.createElement(`div`);
    ui.setAttribute(`data-swipe-deck-ui`, ``);
    ui.className = `swipe-deck-ui`;
    const counter = document.createElement(`span`);
    counter.className = `swipe-deck-count`;
    counter.setAttribute(`aria-live`, `polite`);
    ui.append(
      createDeckButton(`Previous card`, `M15 18l-6-6 6-6`, () => this.prev()),
      counter,
      createDeckButton(`Next card`, `M9 18l6-6-6-6`, () => this.next()),
    );
    this.hiddenArrows = this.findOwnArrows();
    for (const arrow of this.hiddenArrows) arrow.setAttribute(`data-deck-hidden-arrow`, ``);
    this.host.insertAdjacentElement(`afterend`, ui);
    this.ui = ui;
    this.counter = counter;
  }

  private findOwnArrows(): HTMLElement[] {
    let scope: HTMLElement | null = this.host.parentElement;
    for (let level = 0; scope && level < 3; level += 1) {
      const arrows = Array.from(scope.querySelectorAll<HTMLElement>(`button[aria-label]`)).filter((button) => {
        if (
          this.host.contains(button) ||
          button.closest(`[data-swipe-deck-ui], [data-swipe-deck="off"]`) ||
          !/next|prev|previous|scroll|left|right|forward|back/i.test(button.getAttribute(`aria-label`) ?? ``)
        ) {
          return false;
        }
        return button.offsetWidth > 0 && button.offsetHeight > 0;
      });
      if (arrows.length > 0) return arrows;
      if (scope.tagName === `SECTION`) break;
      scope = scope.parentElement;
    }
    return [];
  }

  private onDown = (event: PointerEvent): void => {
    if (event.pointerType === `mouse` && event.button !== 0) return;
    const target = event.target instanceof Element ? event.target : null;
    const card = this.cards[this.current];
    if (!target || !card || !card.contains(target) || target.closest(NO_SWIPE_TARGET_SELECTOR)) return;
    this.settle();
    this.drag = {
      pointerId: event.pointerId,
      originX: event.clientX,
      originY: event.clientY,
      startedAt: performance.now(),
      dx: 0,
      active: false,
      card,
      width: 300,
      zoom: 1,
    };
  };

  private onMove = (event: PointerEvent): void => {
    const drag = this.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    const deltaX = event.clientX - drag.originX;
    const deltaY = event.clientY - drag.originY;
    if (!drag.active) {
      if (Math.abs(deltaY) > 10 && Math.abs(deltaY) > Math.abs(deltaX)) {
        this.drag = null;
        return;
      }
      if (Math.abs(deltaX) < 8 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) return;
      drag.active = true;
      drag.startedAt = performance.now();
      drag.originX = event.clientX - Math.sign(deltaX) * 8;
      drag.width = drag.card.getBoundingClientRect().width || 300;
      drag.zoom = Number.parseFloat(drag.card.style.getPropertyValue(`--deck-zoom`)) || 1;
      try {
        this.track.setPointerCapture(event.pointerId);
      } catch {}
      drag.card.setAttribute(`data-deck-dragging`, ``);
      this.track.setAttribute(`data-deck-live`, ``);
    }
    event.preventDefault();
    drag.dx = event.clientX - drag.originX;
    drag.card.style.setProperty(`--deck-dx`, `${drag.dx / drag.zoom}px`);
    drag.card.style.setProperty(`--deck-tilt`, `${tiltDegrees(drag.dx, drag.width)}deg`);
    this.track.style.setProperty(`--deck-progress`, String(swipeProgress(drag.dx, drag.width)));
  };

  private onUp = (event: PointerEvent): void => {
    const drag = this.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    this.drag = null;
    if (!drag.active) return;
    this.suppressClickUntil = performance.now() + 400;
    if (isCommittedSwipe(drag.dx, performance.now() - drag.startedAt, drag.width)) {
      this.go(swipeDirection(drag.dx));
    } else {
      this.springBack(drag);
    }
  };

  private onCancel = (event: PointerEvent): void => {
    const drag = this.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;
    this.drag = null;
    this.springBack(drag);
  };

  private springBack(drag: DragState): void {
    drag.card.removeAttribute(`data-deck-dragging`);
    drag.card.style.removeProperty(`--deck-dx`);
    drag.card.style.removeProperty(`--deck-tilt`);
    this.track.removeAttribute(`data-deck-live`);
    this.track.style.removeProperty(`--deck-progress`);
  }

  private onClick = (event: MouseEvent): void => {
    if (performance.now() < this.suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  private onDragStart = (event: Event): void => {
    event.preventDefault();
  };
}

// Starts watching the page for horizontal rails and turns them into swipe decks.
// Returns a cleanup function that tears every deck down.
export function startSwipeDecks(): () => void {
  const decks = new Map<HTMLElement, SwipeDeck>();
  let scanTimer = 0;
  let bootTimer = 0;
  let observing = false;

  const scan = (): void => {
    scanTimer = 0;
    for (const [host, deck] of decks) {
      if (!host.isConnected || !deck.track.isConnected || deck.count < 2) {
        deck.destroy();
        decks.delete(host);
      }
    }
    const elements = Array.from(document.body.getElementsByTagName(`*`));
    for (const element of elements) {
      if (!(element instanceof HTMLElement) || decks.has(element)) continue;
      const forced = element.getAttribute(`data-swipe-deck`) === `on`;
      if (
        (!forced && !isScrollRail(element)) ||
        element.closest(`[data-swipe-deck-track]`) ||
        (!forced && element.closest(SWIPE_DECK_OPT_OUT_SELECTOR))
      ) {
        continue;
      }
      const track = forced ? element : findDeckTrack(element);
      if (/^(TABLE|THEAD|TBODY|TR)$/.test(track.tagName)) continue;
      const layout = detectDeckLayout(element, track, !forced);
      if (!layout) continue;
      const deck = new SwipeDeck(element, track, layout);
      deck.mount();
      decks.set(element, deck);
    }
  };

  const scheduleScan = (): void => {
    if (scanTimer) window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(scan, 220);
  };

  const observer = new MutationObserver(scheduleScan);

  const start = (): void => {
    if (observing) return;
    observing = true;
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener(`load`, scheduleScan, true);
    window.addEventListener(`resize`, scheduleScan);
    scan();
  };

  const armStart = (): void => {
    bootTimer = window.setTimeout(start, 1200);
  };

  if (document.readyState === `complete`) armStart();
  else window.addEventListener(`load`, armStart, { once: true });

  return () => {
    window.removeEventListener(`load`, armStart);
    if (bootTimer) window.clearTimeout(bootTimer);
    observer.disconnect();
    document.removeEventListener(`load`, scheduleScan, true);
    window.removeEventListener(`resize`, scheduleScan);
    if (scanTimer) window.clearTimeout(scanTimer);
    for (const deck of decks.values()) deck.destroy();
    decks.clear();
  };
}

// Mounts a deck on one rail (instead of scanning the page like startSwipeDecks).
// Returns its cleanup, or null when the rail does not look like a card rail.
export function mountSwipeDeck(host: HTMLElement): (() => void) | null {
  if (!isScrollRail(host)) return null;
  const track = findDeckTrack(host);
  const layout = detectDeckLayout(host, track, true);
  if (!layout) return null;
  const deck = new SwipeDeck(host, track, layout);
  deck.mount();
  return () => deck.destroy();
}
