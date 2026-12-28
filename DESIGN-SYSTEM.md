# Masters' Union design system

One reference for building MU pages. It combines two Figma files:

| Source | What it gives |
|---|---|
| **MOZACK** (`kRWo31ix9H6W1JhQhNoTjm`) | Colours, typography, spacing, corner radius, buttons, tags, cards, scribbles, logo |
| **Design System 2026 → Graphic Elements** (`81ulDOIFPSMbK46M0bJ79L`, node `1327:36090`) | Circle Glow, World map |

All values below are in [`styles/tokens.css`](styles/tokens.css) as CSS variables. Use the variable, not the raw value.

---

## 1. Colour

### Neutrals (Grey/100 → Grey/5)

Neutrals do most of the work: backgrounds, text, separators, modals.

| Token | Hex | Use |
|---|---|---|
| `--grey-100` | `#FFFFFF` | Light section background, light buttons, cards on dark |
| `--grey-95` | `#FAFAFA` | Light section background (soft) |
| `--grey-90` | `#F5F5F5` | Hover on white buttons |
| `--grey-80` | `#E5E5E5` | Hairlines and image borders on light |
| `--grey-70` | `#D4D4D4` | Border of the light Primary button |
| `--grey-60` | `#A3A3A3` | Disabled text |
| `--grey-50` | `#737373` | Secondary text on light (captions, roles) |
| `--grey-40` | `#525252` | |
| `--grey-30` | `#404040` | Body text on light, when not full black |
| `--grey-20` | `#262626` | Border of the dark button, hairlines on dark |
| `--grey-10` | `#171717` | Raised surface on dark, scribble strokes on dark |
| `--grey-5` | `#090909` | Dark section background, primary text on light |

### Brand

| Token | Hex | Use |
|---|---|---|
| `--mu-teal` | `#39B5D7` | Focus ring, data (charts), icon rings |
| `--mu-yellow` | `#F7D344` | Accent word on dark, live dots, highlights |
| `--mu-orange` | `#E38330` | Accent on light (kickers, rules), data |

### Gradient

Two gradients, each with one job. Large areas stay quiet; strong colour is kept small.

| Token | Value | Use for |
|---|---|---|
| `--mu-gradient-soft` (Dawn Mist) | `#C4E7EF → #DCEDDF → #F8EDC8 → #F6DCC2 → #EDC3A6` | **Surfaces.** Section washes, cards, banners, hover fills on light pages. Pair with `--mu-gradient-sheen` on top for depth |
| `--mu-gradient` (Dawn Mist Rich, alias `--mu-gradient-accent`) | `#A9DCE6 → #CFE4CF → #F4E2AE → #F0C9A2 → #E6A989` | **Accents.** Gradient borders, dividers, progress bars, active tabs, the lit glass window in the hero, anything on a dark background |
| `--mu-gradient-night` (Dawn Mist Night) | `#173840 → #1E3A34 → #3A3522 → #3F2E22 → #45291C` | Optional: one featured dark card. Not used on the home page, where dark sections stay pure black (see Light and dark) |
| `--mu-gradient-sheen` | white radial, top left, 55% → 0 | A highlight laid over a soft surface |
| `--mu-gradient-mid` | `#4FA9C4 → #C9A03A → #D9804A` | **Soft gradient text on light.** The pastel hues deepened just enough to read as a large heading word ("knowing" in Ten Things) |
| `--mu-gradient-ink` | `#2A8DB0 → #B08415 → #C9651F` | **Gradient text on light surfaces.** The same hues deepened to ≥3:1 on `#FAFAFA`. Large display words only (e.g. "knowing" in Ten Things), never body text |
| `--mu-gradient-brand` | `#39B5D7 → #F7D544 → #E38330`, 97.47° | Reference only. **Never on pages** |

Rules:

- **Default to soft.** If in doubt, use `--mu-gradient-soft`.
- **Accent stays small:** about 5–10% of what's on screen. Used large, it looks like a startup or kids' app, not an institution.
- **One gradient element per screen.** If a card has a gradient fill, its button does not.
- **Never behind body text.** Only behind headings or empty space.
- **Always 90°, teal on the left.** The same direction everywhere.
- **On dark sections use the accent gradient, at 40–60% opacity.** Soft washes out to near-white on `--grey-5`.

### Light and dark

The system is dark-first, and every component has a light variant. Pages alternate the two:

| Surface | Background | Text | Secondary text | Hairline | Accent word |
|---|---|---|---|---|---|
| Dark | `--dark-bg` (`#000`) + `--dark-spot` (studio light from the top) | `--dark-ink` | `--dark-mute` (64%) | `--dark-hair` (10% white) | `--mu-gradient` |
| Light | `--grey-100` / `--grey-95` | `--grey-5` | `--grey-50` | `--grey-80` | `--grey-5` (italic) or `--mu-orange` |

---

## 2. Typography

Two families. **Galano Grotesque** (Regular 400, Medium 500, SemiBold 600) for everything set in sans, and
**Fraunces 72pt** (Regular, Italic) for the serif. Never use Thin weights of either.

A heading is a pair: the Galano part in regular, then the key word in Fraunces italic, set a little larger
so the two read as one size. Line height is 1.1 for section headings and 1.04 for the hero.

> **Ten things worth** *knowing* — Galano 44 + Fraunces italic 52 (section heading, desktop)

### Type scale (mandatory)

**Fixed sizes, one per role, the same in every section.** No vw/vh-based font sizes. Each role steps down
at two breakpoints. All values are tokens in [`styles/tokens.css`](styles/tokens.css); the per-section mapping is
`theme.css › 11. TYPE SYSTEM`.

| Role | Where | Font | Desktop | Tablet ≤1024 | Phone ≤760 | Line height | Token |
|---|---|---|---|---|---|---|---|
| **Display** | Hero heading only (“Learn by *doing.*”) | Galano + Fraunces italic | 88 / 100px | 64 / 72px | 40 / 46px | 1.04 | `--fs-display-s` / `--fs-display-i` |
| **H2 · Section heading** | The main heading of every section | Galano + Fraunces italic | 44 / 52px | 38 / 44px | 28 / 32px | 1.1 | `--fs-h2-s` / `--fs-h2-i` (pair: `--h2-s`, `--h2-i`) |
| **H3 · Subheading** | Card, story and hour titles | Fraunces regular | 26px | 24px | 22px | 1.2 | `--fs-h3` |
| **Body** | Every paragraph under a heading or subheading | Galano regular | 15px | 15px | 14px | 1.6 | `--fs-body` |
| **Hero lede** | The hero's intro line only | Galano regular | 18px | 18px | 15px | 1.6 | `--fs-lede-hero` |
| **Label L1** | Section eyebrow above the heading | Galano Medium, uppercase, 1px tracking | 12px | 12px | 12px | 1 | `--fs-label` |
| **Label L2** | Small labels inside content: kickers, meta, stat captions | Galano Medium, uppercase, 1px tracking | 11px | 11px | 11px | 1 | `--fs-label-sm` |

In a heading pair the Fraunces word is set a little larger (44 → 52) so the two read as one size.

### Heading colour (mandatory)

Every section heading looks the same:

| Part | On light sections | On dark sections |
|---|---|---|
| Plain part (Galano) | `--grey-5` #090909 | #FAFAFA |
| Italic key word (Fraunces) | `--mu-gradient-mid` (teal → gold → orange, deepened to read on white) | `--mu-gradient` (the pastel, reads on #090909) |
| Eyebrow label | rgba(9,9,9,.56) + 7px gradient dot | rgba(250,250,250,.6) + 7px gradient dot |

No per-section accent colours on headings (no yellow word here and orange word there).
Accent colours may still be used *inside* content (a story's chip, the dial's active hour).

### Type spacing (mandatory)

| Gap | Desktop | Tablet | Phone | Token |
|---|---|---|---|---|
| Eyebrow label → heading | 16px | 16px | 12px | `--gap-label` |
| Heading → the paragraph right under it | 24px | 24px | 16px | `--gap-head-text` |
| Section heading block → the section's content | 40px | 36px | 28px | `--gap-head-content` |
| Subheading → its text, and between the text blocks of one card | 12px | 12px | 12px | `--gap-h3-text` |
| Last text block → a CTA under it | 24px (2 × text gap) | 24px | 24px | — |

Every section follows the same stack:

```
EYEBROW LABEL            L1 12px
   ↕ 16
Section heading          H2 44 / 52
   ↕ 24
Intro paragraph          Body 15 (optional)
   ↕ 40
┌ content ───────────────────────────┐
│ KICKER                 L2 11px     │
│   ↕ 12                             │
│ Subheading             H3 26       │
│   ↕ 12                             │
│ Paragraph              Body 15     │
│   ↕ 24                             │
│ [ CTA ]                            │
└────────────────────────────────────┘
```

Exceptions: big decorative numbers (the story counter, stat figures, the dial's phase word) are graphics, not text roles,
and keep their own size. Don't add a new size for a text role: use the scale.

---

## 3. Spacing

| Step | Web | Mobile |
|---|---|---|
| 1 | 8px | 4px |
| 2 | 12px | 8px |
| 3 | 16px | 12px |
| 4 | 20px *(special cases only)* | 16px |
| 5 | 24px | 20px *(special cases only)* |
| 6 | 28px *(special cases only)* | 24px |
| 7 | 32px | 28px *(special cases only)* |
| 8 | 40px | 32px |
| 9 | 60px | 40px |
| 10 | 80px | 60px |

Tokens: `--sp-1` … `--sp-10` (web values).

### Container (mandatory)

Every section puts its content inside **one 1240px container**, centred, so all sections line up on the same edges.

| Token | Value | Use |
|---|---|---|
| `--container` | `1240px` | Max content width |
| `--gutter` | `clamp(20px, 4.6vw, 72px)` | Side space on screens narrower than the container |
| `--container-w` | `min(1240px, 100% − 2 × gutter)` | Width of a section's wrapper: `width:var(--container-w); margin-inline:auto` |
| `--container-x` | `max(gutter, (100% − 1240px) / 2)` | For absolutely positioned layouts: `left/right:var(--container-x)` |

- **Content** (headings, text, cards, controls, nav) must sit inside the container.
- **Backgrounds, photos and decoration** (hero image, ambient glows, the Day-at-MU dial) may run full-bleed.
- A section with side padding `var(--gutter)` gets a wrapper with `max-width:var(--container)`. A section with no padding gets `width:var(--container-w)`.
- Don't set another max-width on a section wrapper (no 1320, 1360, 1600).

### Section spacing (mandatory)

Every section has the **same top and bottom padding: `--section-py` = 80px** (60px on phones, ≤760px; spacing step 10).

- Set as `padding-top/bottom: var(--section-py)` on the section. Don't give a section its own vertical padding.
- The hero is a full-screen photo and has none.
- Pinned sections (Day at MU) put the same space on their content column instead.

### Section height and content (mandatory)

- **A section is as tall as its content:** `80px + content + 80px`. Don't force a section to a full screen (`100vh`).
  Only the hero (a full-screen photo) and pinned scroll sections (Day at MU) fill the screen.
- **Never hide content.** No line clamps, no “…” truncation, no `display:none` on text at smaller screens.
  If something doesn't fit, the layout changes (stacks, wraps, or scrolls inside its card); the text stays.
- A carousel or 3D stage that needs a fixed height gets it on the stage only, e.g. Masterclasses `clamp(460px, 58vh, 600px)`.

## 4. Corner radius

| Token | Web | Mobile | Use |
|---|---|---|---|
| `--r-1` | 8px | 4px | Small images, chips inside cards |
| `--r-2` | 16px | 8px | Cards, large images |
| `--r-3` | 20px | 16px | Feature panels |
| `--r-pill` | 54px | 54px | Every button ("full") |

Tag buttons use 60px.

---

## 5. Components

### Main Button

A pill (54px radius) with Galano Medium 16/1.5 text and the MU ↗ arrow (22px) on the right, 8px gap.
It has a 2.5px backdrop blur.

| Size | Padding | Height |
|---|---|---|
| L | 14px 24px | 52px |
| M | ~10px 20px | 45px |
| S | ~8px 16px | 38px |

| Type | Light mode | Dark mode |
|---|---|---|
| **Primary** | White, border `#D4D4D4`, text `#090909` | `#090909`, border `#262626`, white text |
| **Transparent** | — | `rgba(255,255,255,.2)`, white border, white text |
| **Stroke Gradient** | Gradient border, dark text | Gradient border (teal start), white text |
| **StrokeBW** | Black border | White border |
| **Link / Orange Link** | Text with arrow, no box | |
| **Play / Expand / Collapse** | Round icon buttons, 40 or 48px (Play), 42px (Expand/Collapse) | |

Every type has a Disabled state. On hover the arrow swaps to its hover version (`--g-mu-arrow-hover`).

In code: `.btn` + `.btn--primary` / `.btn--ghost` (Transparent) + `.btn--lg`.

### Site buttons (animated)

Three animated buttons, picked in the button lab (`/buttons`). They are the buttons for the whole site:
use these for new work, and move old CTAs over to them. Styles live in
[`styles/components/buttons.css`](styles/components/buttons.css). `components/ButtonFx.jsx` (mounted once in the layout) drives the glass effect.

| Role | Class | What it does | Use for |
|---|---|---|---|
| **Apply** (primary) | `.mu-btn .mu-btn--apply` | On hover a round arrow button pushes in on the **right** and the arrow turns from ↗ to → | “Apply now”, the one main CTA of a screen |
| **Register** | `.mu-btn .mu-btn--press` | A yellow physical key: rises on hover, presses down on click | “Register now”, events, form submits |
| **Download** (secondary) | `.mu-btn .mu-btn--glass` | Clear watery glass with a top highlight and a slow ripple of light. On hover, MU colour pools from the cursor like water and the icon bobs | “Download brochure”, secondary actions, buttons over imagery |

Add **`.mu-btn--on-light`** on light sections:

| | On dark / imagery | On light (`.mu-btn--on-light`) |
|---|---|---|
| Apply | White pill, black text, black circle | Black pill, white text, yellow circle |
| Register | Yellow key, gold base | Same, softer shadow |
| Download | Clear glass, white text | Milky glass, dark text |

Markup:

```html
<a class="mu-btn mu-btn--apply" href="/apply">Apply now<span class="mu-btn__i"><svg><!-- arrow --></svg></span></a>
<button class="mu-btn mu-btn--press">Register now</button>
<a class="mu-btn mu-btn--glass" href="/brochure.pdf">Download brochure <svg><!-- download --></svg></a>
```

Rules:

- **One Apply per screen.** If there is a second action, it is a Download (glass) button, never a second Apply.
- **Apply's arrow sits on the right**, inside `.mu-btn__i`, with no space between the label and the span. On touch screens (no hover) the arrow is always shown.
- **Glass works best over imagery or dark sections.** On plain light sections use `.mu-btn--on-light`.
- **Register is for committing to something** (an event, a form). Not for navigation.
- Size: 52px tall, 54px pill radius, Galano Medium 16px. All three share this.
  **`.mu-btn--sm`** (40px tall, 14px text) is for the nav bar only (“Apply 2027”).
- Where they are used now: nav “Apply 2027” (Apply, small) · hero “Apply now” (Apply) + “Explore programmes” (glass) ·
  Student stories “All stories” and “Read the story” (glass, on light) · Masterclasses “Watch” (glass) ·
  A day at MU “See a day in the life” (glass, on light; turns clear at night).
  Carousel controls (prev / next / play) stay as round icon buttons: they are controls, not CTAs.
- Reduced motion: the movement stops; colours and states still change.

### Tag Button

A pill (60px) with Fraunces Regular text and padding 8px 20px 10px.
Size L uses 18px text (40px tall), size S uses 13px (34px tall).

| | Selected | Unselected |
|---|---|---|
| On light | `#090909` fill, white text | `#090909` border, dark text |
| On dark | White fill, dark text | White border, white text |

### Cards

- **Programme card:** dark (`#090909`) panel. Title is Galano with the programme name in Fraunces. Below it, three facts with a 28px outlined icon each (On Campus, Eligibility, Duration), a deadline chip, and a white Primary button.
- **Statistics card:** dark panel, 16px radius, `#262626` border. Big figure in Fraunces with its unit in Fraunces italic, then a Galano label. Charts use teal, yellow and orange with hatching.
- **Profile card:** white. 100px photo with a 12px radius and `#E5E5E5` border. Name in Galano 14 `#404040`, a hairline, the credential in Fraunces italic 14, and the role in Galano 12 `#737373`. A LinkedIn icon sits in a 24px ring with a teal border.
- Others in the file: Course details, Breather, Professor, Curriculum, Video, News, Announcement, Shark Tank, Link and Visit Campus cards.

---

## 6. Graphic elements

All are on the UnionStack CDN and exposed as tokens:

| Element | Token | Source | Use |
|---|---|---|---|
| Circle Glow | `--g-circle-glow` | Design System 2026 | Soft yellow light behind a light section's heading |
| World map | `--g-world-map` | Design System 2026 | Light grey world with India in dark grey. For "global" stories (faculty, alumni, recruiters) on light sections |
| Scribble, section, dark | `--g-scribble-dark` | MOZACK / Scribble | Full-section background for dark sections (`#171717` strokes on `#090909`) |
| Scribble, section, light | `--g-scribble-light` | MOZACK / Scribble | Full-section background for light sections (on `#FFFFFF`) |
| Gradient scribble | `--g-scribble-gradient` | MOZACK / Scribble | The short underline scribble under a heading's italic word. Filled with `--mu-gradient` through a mask |
| Grey scribble | `--g-scribble-grey` | MOZACK / Scribble | Plain grey version of the same underline |
| MU arrow (+ hover) | `--g-mu-arrow`, `--g-mu-arrow-hover` | MOZACK / Button | Arrow for dark buttons |
| Button arrows | `--g-arrow-on-light`, `--g-arrow-on-dark` | MOZACK / Button | ↗ arrow inside white and dark buttons |

**Scribbles: one place only.** The dark section scribble is the background of the Faculty section (`FacultyMix`), inlined as SVG and kept still (no draw-in, no sweep). Its only motion is a mouse torch that lights it in the gradient. No underline scribbles under heading words, and no scribble backgrounds anywhere else.
The four scribble tokens stay in `tokens.css` only as a record of the Figma assets.

---

## 7. Rules of thumb

1. Dark and light sections alternate. Don't put two busy dark sections back to back without a light one between, where the story allows.
2. Accents are a single italic Fraunces word per heading. On dark it's yellow, on light it's black (or orange for small kickers).
3. Labels are Galano, uppercase, with 1px tracking. Not a monospace font.
4. No grain and no coloured fog. Depth comes from the Circle Glow and soft shadows. No scribbles, except the still one behind Faculty.
5. Every image and font comes from the CDN. Nothing is committed to the repo.
