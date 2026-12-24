"use client";

import { trackCta } from "@/lib/leads";
import { stageOptions, usePersona } from "@/lib/persona";

/*
 * Optional, never blocking: four pills in the hero that set the visitor's stage. Clicking the
 * active pill clears it. The chapters read the stage through usePersona; nothing depends on it.
 */
export function StagePicker() {
  const { stage, setStage } = usePersona();

  return (
    <div className="stage-picker">
      <p id="stage-picker-label" className="stage-picker__label">
        Tell us where you are
      </p>
      <div role="group" aria-labelledby="stage-picker-label" className="stage-picker__options">
        {stageOptions.map((option) => {
          const active = option.id === stage;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                trackCta(active ? "stage-clear" : "stage-pick", { stage: option.id });
                setStage(active ? null : option.id);
              }}
              className={`stage-picker__pill ${active ? "stage-picker__pill--active" : "stage-picker__pill--idle"}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="stage-picker__note" aria-live="polite">
        {stage ? "Got it. The page will lean your way." : null}
      </p>
    </div>
  );
}
