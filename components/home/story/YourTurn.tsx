"use client";

import { ProgrammeFinder } from "@/components/home/ProgrammeFinder";
import { ChapterEyebrow, ChapterShell } from "@/components/home/story/ChapterShell";
import { StoryButton, StoryLink } from "@/components/home/story/StoryButton";
import { trackCta, whatsappLink } from "@/lib/leads";
import { requestStudentChatOpen } from "@/lib/quick-links";
import { getStageOption, usePersona } from "@/lib/persona";

// Imported by HomePage for the floating prospectus button.
export const prospectusPdfUrl = "/__l5e/assets-v1/7252263f-1f0c-4e41-845e-16e21e1e6dce/mu-prospectus-2026-final.pdf";

type YourTurnAction = {
  kicker: string;
  copy: string;
  label: string;
  cta: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  /** A quieter second way in, for visitors who prefer WhatsApp. */
  alt?: { label: string; href: string; cta: string };
};

function useActions(): YourTurnAction[] {
  const { stage } = usePersona();
  return [
    {
      kicker: "Read at your pace",
      copy: "The full prospectus, programme by programme.",
      label: "Read the prospectus",
      cta: "your-turn-prospectus",
      href: prospectusPdfUrl,
      external: true,
      alt: { label: "Get it on WhatsApp", href: whatsappLink("prospectus", stage), cta: "your-turn-prospectus-whatsapp" },
    },
    {
      kicker: "Hear it live",
      copy: "Free live sessions with admissions and faculty. Ask anything.",
      label: "See live sessions",
      cta: "your-turn-live-sessions",
      href: "#live-sessions",
    },
    {
      kicker: "Ask a student",
      copy: "Real students, not AI. Classes, projects, placements, hostel life.",
      label: "Chat with a student",
      cta: "your-turn-student-chat",
      onClick: requestStudentChatOpen,
    },
    {
      kicker: "Ask admissions",
      copy: "Not sure which programme fits? Admissions replies on WhatsApp.",
      label: "Message admissions",
      cta: "your-turn-admissions-whatsapp",
      href: whatsappLink("admissions", stage),
      external: true,
    },
  ];
}

/*
 * Chapter 07: the place to act. The programme finder opens on the category for the stage the
 * visitor picked in the hero (if any), then four secondary actions. Nothing here scrubs.
 */
export function YourTurn() {
  const { stage } = usePersona();
  const initialCategory = getStageOption(stage)?.programmeCategory;
  const actions = useActions();

  return (
    <ChapterShell id="your-turn" bare className="your-turn">
      <ChapterEyebrow id="your-turn" className="your-turn__eyebrow" />
      <ProgrammeFinder initialCategory={initialCategory} />
      <ul className="your-turn__actions">
        {actions.map((action) => (
          <li key={action.label} className="your-turn__card">
            <p className="your-turn__kicker">{action.kicker}</p>
            <p className="your-turn__copy">{action.copy}</p>
            <div className="your-turn__card-actions">
              {action.href ? (
                <StoryLink
                  href={action.href}
                  external={action.external}
                  variant="outline"
                  size="sm"
                  className="your-turn__action"
                  cta={action.cta}
                >
                  {action.label}
                </StoryLink>
              ) : (
                <StoryButton
                  variant="outline"
                  size="sm"
                  arrow
                  className="your-turn__action"
                  cta={action.cta}
                  onClick={action.onClick}
                >
                  {action.label}
                </StoryButton>
              )}
              {action.alt && (
                <a
                  href={action.alt.href}
                  target="_blank"
                  rel="noreferrer"
                  className="story-cta__whatsapp"
                  onClick={() => trackCta(action.alt!.cta)}
                >
                  {action.alt.label}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </ChapterShell>
  );
}
