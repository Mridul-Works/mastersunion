"use client";

/*
 * Chapter 01 action row: the primary CTA (its label follows the stage picked just above it)
 * and WhatsApp admissions, so a visitor who already knows what they want never has to scroll.
 */

import { MessageCircle } from "lucide-react";
import { StoryLink } from "@/components/home/story/StoryButton";
import { primaryCta } from "@/data/home/story";
import { primaryCtaLabel, trackCta, whatsappLink } from "@/lib/leads";
import { usePersona } from "@/lib/persona";

export function HeroCta() {
  const { stage } = usePersona();
  return (
    <div className="hero-cta">
      <StoryLink href={primaryCta.href} cta="hero-primary">
        {primaryCtaLabel(stage)}
      </StoryLink>
      <a
        href={whatsappLink("hero", stage)}
        target="_blank"
        rel="noreferrer"
        className="hero-cta__whatsapp"
        onClick={() => trackCta("hero-whatsapp")}
      >
        <MessageCircle className="hero-cta__icon" aria-hidden />
        Talk to admissions
      </a>
    </div>
  );
}
