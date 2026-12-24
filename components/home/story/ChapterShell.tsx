"use client";

import type { ReactNode } from "react";
import { getChapter, type StoryChapterId } from "@/data/home/story";
import { cn } from "@/lib/utils";

/** Sets the words of `accent` (which must appear in `text`) in Fraunces italic. */
export function withAccent(text: string, accent?: string): ReactNode {
  if (!accent) return text;
  const at = text.lastIndexOf(accent);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <em className="story-accent">{accent}</em>
      {text.slice(at + accent.length)}
    </>
  );
}

export function ChapterEyebrow({ id, className }: { id: StoryChapterId; className?: string }) {
  const chapter = getChapter(id);
  return (
    <p className={cn("story-eyebrow", className)}>
      <span className="story-eyebrow__n">{chapter.n}</span>
      <span className="story-eyebrow__slash" aria-hidden>
        /
      </span>
      {chapter.eyebrow}
    </p>
  );
}

type ChapterShellProps = {
  id: StoryChapterId;
  title?: ReactNode;
  lede?: ReactNode;
  /** Sits beside the heading on desktop (CTA, stats). */
  aside?: ReactNode;
  /** Skip the standard header; the chapter draws its own (it should still render ChapterEyebrow). */
  bare?: boolean;
  className?: string;
  innerClassName?: string;
  children?: ReactNode;
};

/** The one section wrapper for every story chapter: id, eyebrow "04 / Who teaches", title, lede. */
export function ChapterShell({ id, title, lede, aside, bare, className, innerClassName, children }: ChapterShellProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={bare ? undefined : headingId} className={cn("story-chapter", className)}>
      <div className={cn("story-chapter__inner", innerClassName)}>
        {!bare && (
          <header className={cn("story-chapter__head", aside ? "story-chapter__head--split" : undefined)}>
            <div className="story-chapter__head-main">
              <ChapterEyebrow id={id} />
              {title && (
                <h2 id={headingId} className="story-chapter__title">
                  {title}
                </h2>
              )}
              {lede && <p className="story-chapter__lede">{lede}</p>}
            </div>
            {aside && <div className="story-chapter__aside">{aside}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
