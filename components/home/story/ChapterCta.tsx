"use client";

/*
 * The end-of-chapter call to action. Every chapter closes with the same three things, so a
 * visitor who is convinced at any point has a next step:
 * 1. the primary CTA (persona-aware label, scrolls to "Your turn"),
 * 2. one secondary action that fits the chapter,
 * 3. a WhatsApp line to admissions with a message for this chapter.
 */

import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { StoryLink } from "@/components/home/story/StoryButton";
import { primaryCta } from "@/data/home/story";
import { primaryCtaLabel, trackCta, whatsappLink, type LeadContext } from "@/lib/leads";
import { usePersona } from "@/lib/persona";

export type ChapterCtaAction = { label: string; href: string; external?: boolean; cta: string };

type ChapterCtaProps = {
  context: LeadContext;
  /** One line that turns the chapter into a reason to act. */
  line: ReactNode;
  secondary?: ChapterCtaAction;
  /** Replace the secondary link with custom content (a lead widget button, for example). */
  secondarySlot?: ReactNode;
};

export function ChapterCta({ context, line, secondary, secondarySlot }: ChapterCtaProps) {
  const { stage } = usePersona();
  return (
    <div className="story-cta" data-cta-context={context}>
      <p className="story-cta__line">{line}</p>
      <div className="story-cta__actions">
        <StoryLink href={primaryCta.href} cta={`${context}-primary`}>
          {primaryCtaLabel(stage)}
        </StoryLink>
        {secondarySlot ??
          (secondary && (
            <StoryLink href={secondary.href} external={secondary.external} variant="outline" cta={secondary.cta}>
              {secondary.label}
            </StoryLink>
          ))}
      </div>
      <a
        href={whatsappLink(context, stage)}
        target="_blank"
        rel="noreferrer"
        className="story-cta__whatsapp"
        onClick={() => trackCta(`${context}-whatsapp`)}
      >
        <MessageCircle className="story-cta__whatsapp-icon" aria-hidden />
        Questions? Message admissions on WhatsApp
      </a>
    </div>
  );
}
