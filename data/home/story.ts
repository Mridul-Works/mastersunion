/*
 * The homepage chapters, in order. This is the only list of chapters: the page order
 * (components/home/story/StoryChapters.tsx), the section nav (HomePage.tsx) and every
 * chapter header (ChapterShell) read it.
 */

export type StoryChapterId = "why" | "tuesday" | "faculty" | "paths" | "beyond" | "your-turn";

export type StoryChapter = {
  id: StoryChapterId;
  /** Two-digit chapter number. 01 is the hero, so chapters start at 02. */
  n: string;
  navLabel: string;
  eyebrow: string;
};

export const storyChapters: StoryChapter[] = [
  { id: "why", n: "02", navLabel: "Why", eyebrow: "Why we exist" },
  { id: "tuesday", n: "03", navLabel: "A Tuesday", eyebrow: "A typical Tuesday" },
  { id: "faculty", n: "04", navLabel: "Who teaches", eyebrow: "Who teaches" },
  { id: "paths", n: "05", navLabel: "Where it leads", eyebrow: "Where it leads" },
  { id: "beyond", n: "06", navLabel: "Beyond campus", eyebrow: "Beyond campus" },
  { id: "your-turn", n: "07", navLabel: "Your turn", eyebrow: "Your turn" },
];

export function getChapter(id: StoryChapterId): StoryChapter {
  const chapter = storyChapters.find((item) => item.id === id);
  if (!chapter) throw new Error(`Unknown story chapter: ${id}`);
  return chapter;
}

/** The one primary call to action, used with the same label everywhere. */
export const primaryCta = { label: "Find your path", href: "#your-turn" } as const;
