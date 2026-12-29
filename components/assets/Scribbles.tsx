// The scribble section of /assets: every way of growing, on light panels and then on dark ones.
import ScribbleGrow, { type ScribbleTone, type ScribbleVariant } from "@/components/assets/ScribbleGrow";

const VARIANTS: Array<{ id: ScribbleVariant; name: string; note: string }> = [
  { id: "draw", name: "Draw", note: "A dot lands, then the line is written in one stroke." },
  { id: "swell", name: "Swell", note: "A hairline fills with ink from left to right." },
  { id: "rise", name: "Rise", note: "A straight line springs into the scribble, then stretches straight again, on a loop." },
  { id: "zoom", name: "Zoom", note: "A small mark grows until it runs off the frame." },
];

const TONES: Array<{ id: ScribbleTone; title: string }> = [
  { id: "light", title: "On light" },
  { id: "dark", title: "On dark" },
];

export default function Scribbles() {
  return (
    <section className="scribbles" aria-labelledby="scribbles-title">
      <div className="scribbles__inner">
        <header className="scribbles__head">
          <h1 id="scribbles-title" className="scribbles__title">
            The scribble, <span className="scribbles__title-accent">growing</span>
          </h1>
        </header>
        {TONES.map((tone) => (
          <div key={tone.id} className="scribbles__set">
            <h2 className="scribbles__set-title">{tone.title}</h2>
            <div className="scribbles__grid">
              {VARIANTS.map((v) => (
                <ScribbleGrow key={v.id} variant={v.id} tone={tone.id} name={v.name} note={v.note} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
