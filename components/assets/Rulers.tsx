// The ruler section of /assets: four markers, on light panels and then on dark ones.
import RulerMarker, { type RulerVariant } from "@/components/assets/RulerMarker";
import type { ScribbleTone } from "@/components/assets/ScribbleGrow";

const VARIANTS: Array<{ id: RulerVariant; name: string; note: string }> = [
  { id: "ruler", name: "Ruler", note: "Even marks, with one line and a dot for where you are." },
  { id: "wave", name: "Wave", note: "The marks swell towards the dot as it passes." },
  { id: "fill", name: "Fill", note: "The bar fills with colour and the passed marks stay lit." },
  { id: "scribble", name: "Scribble", note: "The line pulls straight as it moves and scribbles when it stops." },
];

const TONES: Array<{ id: ScribbleTone; title: string }> = [
  { id: "light", title: "On light" },
  { id: "dark", title: "On dark" },
];

export default function Rulers() {
  return (
    <section id="ruler" className="scribbles rulers" aria-labelledby="rulers-title">
      <div className="scribbles__inner">
        <header className="scribbles__head">
          <h2 id="rulers-title" className="scribbles__title">
            The ruler, <span className="scribbles__title-accent">following</span>
          </h2>
        </header>
        {TONES.map((tone) => (
          <div key={tone.id} className="scribbles__set">
            <h3 className="scribbles__set-title">{tone.title}</h3>
            <div className="rulers__grid">
              {VARIANTS.map((v) => (
                <figure key={v.id} className="scribbles__item">
                  <RulerMarker variant={v.id} tone={tone.id} name={v.name} />
                  <figcaption className="scribbles__caption">
                    <div>
                      <h4 className="scribbles__name">{v.name}</h4>
                      <p className="scribbles__note">{v.note}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
