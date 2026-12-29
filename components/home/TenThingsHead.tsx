// Heading row of the one-screen Ten Things (slider and book): the title on the
// left, the two arrows on the right.
import { STACK_TITLE } from "@/data/home/ten-things-stack";

type Props = {
  titleId: string;
  canPrev: boolean;
  canNext: boolean;
  onStep: (dir: 1 | -1) => void;
};

export default function TenThingsHead({ titleId, canPrev, canNext, onStep }: Props) {
  // aria-disabled, not disabled: a disabled button would drop keyboard focus
  // on the last card.
  return (
    <div className="things-one__head">
      <h2 id={titleId} className="things-one__title">
        {STACK_TITLE}
      </h2>
      <div className="things-one__nav">
        <button type="button" className="things-one__btn" aria-label="Previous thing" aria-disabled={!canPrev} onClick={() => canPrev && onStep(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
        </button>
        <button type="button" className="things-one__btn" aria-label="Next thing" aria-disabled={!canNext} onClick={() => canNext && onStep(1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
