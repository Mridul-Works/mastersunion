// "The Dispatch": campus stories, with the same content as mastersunion.org
// #news: eyebrow, headline, a short line beside the prev / next buttons, the
// sideways rail of story cards and a "Browse campus stories" link. The rail,
// the buttons and the link are in CampusStoriesRail (client: prev / next
// buttons, swipe deck on phones); the headline is rendered here on the server.
import { inter } from "@/lib/fonts";
import CampusStoriesRail from "./CampusStoriesRail";

function Header() {
  return (
    <header className="campus-stories__header">
      <p className="campus-stories__eyebrow">The Dispatch · Campus journal</p>
      <h2 id="campus-stories-title" className="campus-stories__title">
        Stories from
        <em className="campus-stories__title-accent">inside the Union.</em>
      </h2>
    </header>
  );
}

export default function CampusStories() {
  return (
    <section id="news" className={`campus-stories ${inter.variable}`} aria-labelledby="campus-stories-title">
      <CampusStoriesRail header={<Header />} />
      <div className="campus-stories__bar" aria-hidden="true" />
    </section>
  );
}
