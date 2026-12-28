'use client';
import { useState } from 'react';

/* Each gradient has a light treatment and a dark treatment. The CSS for both lives in
   styles/lab/gradients.css as --gl-<key>-light / --gl-<key>-dark, so a chosen one can be
   moved into tokens.css as it is. */
const GRADIENTS = [
  {
    key: 'dawn',
    name: 'Dawn Mist',
    tag: 'Live · --mu-gradient-soft (+ --mu-gradient-night on dark)',
    note: 'A blend of Soft and Accent. The sage stop between blue and cream keeps the middle clean; a light highlight top left adds depth.',
    light: ['#C4E7EF', '#DCEDDF', '#F8EDC8', '#F6DCC2', '#EDC3A6'],
    dark: ['#173840', '#1E3A34', '#3A3522', '#3F2E22', '#45291C'],
    darkNote: 'Dawn Mist Night: the same hues taken down to deep tones, so it can fill a large dark surface.',
    isNew: true,
  },
  {
    key: 'rich',
    name: 'Dawn Mist Rich',
    tag: 'Live · --mu-gradient (accent)',
    note: 'More colour than Dawn Mist, still softer than the accent. For one featured surface per screen.',
    light: ['#A9DCE6', '#CFE4CF', '#F4E2AE', '#F0C9A2', '#E6A989'],
    dark: ['#A9DCE6', '#CFE4CF', '#F4E2AE', '#F0C9A2', '#E6A989'],
    darkNote: 'On dark: the same gradient at 50% opacity, following the rule for gradients on dark sections.',
    isNew: true,
  },
  {
    key: 'soft',
    name: 'Soft',
    tag: 'Previous soft · replaced by Dawn Mist',
    note: 'The old surface gradient, for comparison.',
    light: ['#D7F0F7', '#FEF6D6', '#F9E6D6'],
    dark: ['#D7F0F7', '#FEF6D6', '#F9E6D6'],
    darkNote: 'At 50% on black it washes out towards grey, which is why the system uses the accent on dark.',
  },
  {
    key: 'accent',
    name: 'Accent',
    tag: 'Previous accent · replaced by Dawn Mist Rich',
    note: 'The old accent gradient, for comparison.',
    light: ['#A9DDE7', '#F1DB9A', '#ECB283'],
    dark: ['#A9DDE7', '#F1DB9A', '#ECB283'],
    darkNote: 'At 50% opacity on black, as DESIGN-SYSTEM.md asks.',
  },
];

const VIEWS = [
  { id: 'both', label: 'Side by side' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

function Stops({ hexes }) {
  return (
    <ul className="gl-stops">
      {hexes.map((h, i) => (
        <li key={i}><i style={{ background: h }} />{h}</li>
      ))}
    </ul>
  );
}

function Panel({ g, mode }) {
  const hexes = mode === 'light' ? g.light : g.dark;
  return (
    <div className={`gl-panel gl-panel--${mode}`}>
      <div className="gl-panel__top">
        <span>{mode === 'light' ? 'Light theme' : 'Dark theme'}</span>
        <span>{mode === 'light' ? '--grey-95' : '#000000'}</span>
      </div>

      {/* 1. the gradient as a large surface */}
      <div className={`gl-swatch gl-${g.key}--${mode}`} />

      {/* 2. in use: a banner card, a gradient border, a divider */}
      <div className="gl-use">
        <div className={`gl-banner gl-${g.key}--${mode}`}>
          <span className="gl-banner__kicker">Upcoming cohort</span>
          <h4 className="gl-banner__title">Applications close on <em>15 January</em></h4>
          <span className="gl-banner__btn">Apply now</span>
        </div>
        <div className="gl-row">
          <span className={`gl-border gl-${g.key}--${mode}`}><b>Active tab</b></span>
          <span className={`gl-line gl-${g.key}--${mode}`} />
        </div>
      </div>

      <Stops hexes={hexes} />
      <p className="gl-panel__note">{mode === 'light' ? g.note : g.darkNote}</p>
    </div>
  );
}

export default function GradientLab() {
  const [view, setView] = useState('both');

  return (
    <main className="gl">
      <div className="gl__wrap">
        <header className="gl__head">
          <div>
            <p className="gl__eyebrow"><i />Gradient lab</p>
            <h1 className="gl__title">Dawn Mist, in <em>light and dark</em></h1>
          </div>
          <p className="gl__lede">
            The proposed gradients beside the current tokens. Each one is shown on a light surface and a dark surface,
            as a large swatch and in real UI. Sample content.
          </p>
        </header>

        <div className="gl__views" role="group" aria-label="Theme">
          {VIEWS.map(v => (
            <button key={v.id} type="button" id={`gl-view-${v.id}`} aria-pressed={view === v.id} onClick={() => setView(v.id)}>
              {v.label}
            </button>
          ))}
        </div>

        {GRADIENTS.map(g => (
          <section key={g.key} className="gl-item">
            <div className="gl-item__head">
              <h2 className="gl-item__name">{g.name}</h2>
              <span className={`gl-item__tag${g.isNew ? ' is-new' : ''}`}>{g.tag}</span>
            </div>
            <div className={`gl-pair gl-pair--${view}`}>
              {view !== 'dark' && <Panel g={g} mode="light" />}
              {view !== 'light' && <Panel g={g} mode="dark" />}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
