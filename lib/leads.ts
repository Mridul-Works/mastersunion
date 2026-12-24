"use client";

/*
 * Lead capture for the homepage story. Three rules:
 * 1. Every CTA reports a click through trackCta (GTM dataLayer if present, plus a
 *    window event), so every lead can be traced to the chapter that earned it.
 * 2. No dead ends: wherever a form or chat can fail or be offline, offer WhatsApp
 *    admissions with a message pre-filled for that context.
 * 3. Downloads with a lead widget (placement report) go through the widget, not a raw PDF.
 */

import { WHATSAPP_URL } from "@/lib/quick-links";
import { getStageOption, type Stage } from "@/lib/persona";
import { careerSection } from "@/data/home/showcase-core";

/** LeadMatrix widget ids already used on mastersunion.org. */
export const leadWidgets = {
  placementReport: careerSection.download?.widgetId ?? "b1ac6592-0aa7-4f27-afb2-50f9839b5cec",
} as const;

export type LeadContext =
  | "hero"
  | "tuesday"
  | "faculty"
  | "build"
  | "hired"
  | "fellowship"
  | "immersion"
  | "prospectus"
  | "admissions"
  | "events"
  | "chat-offline";

const contextMessage: Record<LeadContext, string> = {
  hero: "Hi, I'm exploring Masters' Union and would like to talk to admissions.",
  tuesday: "Hi, I'd like to know what a normal week at Masters' Union looks like.",
  faculty: "Hi, I'd like to know more about the faculty and live masterclasses.",
  build: "Hi, I want to build a startup while I study. Can we talk?",
  hired: "Hi, I'd like to know more about placements at Masters' Union.",
  fellowship: "Hi, I'd like to know more about the Founder's Fellowship.",
  immersion: "Hi, I'd like to know more about the immersions.",
  prospectus: "Hi, please send me the Masters' Union prospectus.",
  admissions: "Hi, I'd like to talk to admissions.",
  events: "Hi, I tried to register for a live session. Can you help me sign up?",
  "chat-offline": "Hi, I wanted to talk to a current student. Can you connect me?",
};

const stageLine: Record<Stage, string> = {
  school: "I'm in Grade 11 or 12.",
  graduate: "I've graduated.",
  working: "I'm working.",
  family: "I run a family business.",
};

/** WhatsApp admissions link with a message for this context (and the visitor's stage, if picked). */
export function whatsappLink(context: LeadContext, stage: Stage | null = null, extra?: string) {
  const parts = [contextMessage[context], stage ? stageLine[stage] : null, extra ?? null].filter(Boolean);
  return `${WHATSAPP_URL}?text=${encodeURIComponent(parts.join(" "))}`;
}

/** Primary CTA label: generic until the visitor picks a stage, then specific to them. */
export function primaryCtaLabel(stage: Stage | null) {
  const option = getStageOption(stage);
  if (!option) return "Find your path";
  const names: Record<string, string> = {
    undergraduate: "Undergraduate programmes",
    postgraduate: "Postgraduate programmes",
    executive: "Executive programmes",
    family_business: "Family business programmes",
  };
  return names[option.programmeCategory] ?? "Find your path";
}

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Records a CTA click: pushes `mu_cta` to the GTM dataLayer when present and fires `mu:cta`. */
export function trackCta(id: string, detail: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // detail first, so a caller's keys can never replace the GTM event name.
  const payload = { ...detail, event: "mu_cta", cta_id: id, page: window.location.pathname };
  // Queue even before GTM loads: GTM replays dataLayer entries pushed ahead of it.
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push(payload);
  window.dispatchEvent(new CustomEvent("mu:cta", { detail: payload }));
}
