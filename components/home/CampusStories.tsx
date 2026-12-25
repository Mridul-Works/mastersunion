// "The Dispatch": campus stories rail, ported from mastersunion.org
// (section#news on the live homepage). Server wrapper; the rail and its
// prev/next buttons are in CampusStoriesRail.
import { inter } from "@/lib/fonts";
import CampusStoriesRail from "./CampusStoriesRail";

export default function CampusStories() {
  return (
    <section id="news" className={`home-section-rule campus-stories ${inter.variable}`}>
      <CampusStoriesRail />
    </section>
  );
}
