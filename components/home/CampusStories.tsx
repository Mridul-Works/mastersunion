// "The Dispatch": campus stories, with the same content as mastersunion.org
// #news: headline beside the prev / next buttons, the
// sideways rail of story cards and a "Browse campus stories" link. The rail,
// the buttons and the link are in CampusStoriesRail (client: prev / next
// buttons, swipe deck on phones); the headline is rendered here on the server.
import { inter } from "@/lib/fonts";
import CampusStoriesRail from "./CampusStoriesRail";

function Header() {
  return (
    <header className="campus-stories__header">
      <h2 id="campus-stories-title" className="campus-stories__title">
        Stories from
        <em className="campus-stories__title-accent">inside the Union.</em>
      </h2>
    </header>
  );
}

// look="prints" (on /v1) shows the stories as taped photo prints with mouse
// drag, like "10 things to know" there (campus-stories-prints.css).
export default function CampusStories({ look = "plain" }: { look?: "plain" | "prints" }) {
  const prints = look === "prints";
  return (
    <section id="news" className={`campus-stories ${prints ? "campus-stories--prints " : ""}${inter.variable}`} aria-labelledby="campus-stories-title">
      <CampusStoriesRail header={<Header />} drag={prints} />
      <div className="campus-stories__bar" aria-hidden="true" />
    </section>
  );
}
