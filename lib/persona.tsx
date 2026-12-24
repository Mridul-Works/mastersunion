"use client";

/*
 * The visitor's stage, picked once in the hero (StagePicker) and read by the chapters
 * that can tailor themselves: the Tuesday highlight, the default path in "Where it
 * leads", and the programme finder's category. Null means "not picked": every chapter
 * must read the same for everyone in that case.
 */

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Stage = "school" | "graduate" | "working" | "family";
export type StoryPath = "build" | "hired";

export type StageOption = {
  id: Stage;
  label: string;
  /** Slug of the matching group in the programme finder. */
  programmeCategory: string;
  /** Path opened first in chapter 05. */
  path: StoryPath;
};

export const stageOptions: StageOption[] = [
  { id: "school", label: "I'm in Grade 11 or 12", programmeCategory: "undergraduate", path: "build" },
  { id: "graduate", label: "I've graduated", programmeCategory: "postgraduate", path: "hired" },
  { id: "working", label: "I'm working", programmeCategory: "executive", path: "hired" },
  { id: "family", label: "I run a family business", programmeCategory: "family_business", path: "build" },
];

export function getStageOption(stage: Stage | null): StageOption | undefined {
  return stage ? stageOptions.find((option) => option.id === stage) : undefined;
}

const STORAGE_KEY = "mu:stage";

// The stage lives in localStorage (with an in-memory copy if storage is blocked) and is
// read through useSyncExternalStore, so the server render and first paint read null.
let memoryStage: Stage | null = null;
const listeners = new Set<() => void>();

function isStage(value: unknown): value is Stage {
  return stageOptions.some((option) => option.id === value);
}

function readStage(): Stage | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isStage(saved) ? saved : null;
  } catch {
    return memoryStage;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function writeStage(next: Stage | null) {
  memoryStage = next;
  try {
    if (next) window.localStorage.setItem(STORAGE_KEY, next);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {}
  listeners.forEach((listener) => listener());
}

type PersonaValue = { stage: Stage | null; setStage: (stage: Stage | null) => void };

const PersonaContext = createContext<PersonaValue>({ stage: null, setStage: () => {} });

export function PersonaProvider({ children }: { children: ReactNode }) {
  const stage = useSyncExternalStore(subscribe, readStage, () => null);
  const value = useMemo(() => ({ stage, setStage: writeStage }), [stage]);
  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona(): PersonaValue {
  return useContext(PersonaContext);
}
