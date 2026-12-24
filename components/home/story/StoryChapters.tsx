"use client";

/*
 * The homepage story, chapters 02 to 07, in the order of data/home/story.ts.
 * Chapter 01 (the promise) is the hero in HomePage.tsx.
 */

import { FounderThesis } from "@/components/home/story/FounderThesis";
import { ATuesday } from "@/components/home/story/ATuesday";
import { WhoTeaches } from "@/components/home/story/WhoTeaches";
import { PathFork } from "@/components/home/story/PathFork";
import { BeyondCampus } from "@/components/home/story/BeyondCampus";
import { YourTurn } from "@/components/home/story/YourTurn";
import { SiteFooter } from "@/components/site/SiteFooter";

export function StoryChapters() {
  return (
    <div className="story">
      <FounderThesis />
      <ATuesday />
      <WhoTeaches />
      <PathFork />
      <BeyondCampus />
      <YourTurn />
      <SiteFooter />
    </div>
  );
}
