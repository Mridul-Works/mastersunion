// "Student Life". The content is mastersunion.org #student-life (headline, text,
// three slides: campus, accommodation, clubs); the look is this site's own,
// after the Masters' Union admissions graphics: grey sheet, bold headline over
// an italic serif line, the slides as a tabbed stage with a rounded dark photo
// card beside a serif title and fact chips. The live site's swipe slider is
// replaced by tabs, which are in StudentLifeStage (client).
import StudentLifeStage from "./StudentLifeStage";

export default function StudentLife() {
  return (
    <section id="student-life" className="student-life" aria-labelledby="student-life-title">
      <div className="student-life__inner">
        <header className="student-life__head">
          <div>
            <p className="student-life__eyebrow">Student Life</p>
            <h2 id="student-life-title" className="student-life__title">
              A campus, a home, and a calendar
              <em className="student-life__title-accent">that never really stops.</em>
            </h2>
          </div>
          <p className="student-life__lede">
            Classrooms, studios, labs and food court in Gurugram&apos;s business district. Residences sit steps from class. 20+ student-run clubs keep fests, leagues, hackathons and pitch nights running all year.
          </p>
        </header>

        <StudentLifeStage />
      </div>
    </section>
  );
}
