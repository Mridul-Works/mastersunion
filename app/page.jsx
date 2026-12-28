import SiteNav from '@/components/sections/SiteNav';
import Hero from '@/components/sections/Hero';
import TenThings from '@/components/sections/TenThings';
import StudentStories from '@/components/sections/StudentStories';
import LiveSessions from '@/components/sections/LiveSessions';
import Masterclasses from '@/components/sections/Masterclasses';
import DayAtMU from '@/components/sections/DayAtMU';
import FacultyMix from '@/components/sections/FacultyMix';
import OutcomesStory from '@/components/sections/OutcomesStory';
import Abroad from '@/components/sections/Abroad';

/* Section order and theme: white and black alternate (D = dark, the shared --dark-* surface; L = light):
   Hero D · Ten things L · Student stories D · Live sessions L · Masterclasses D · A day at MU L · Faculty D · Outcomes story L→D (3 chapters: placed · why light, build dark) · Terms abroad L
   (Live sessions replaces the old Admissions connect deck and FacultyMix the old pinned Faculty. Programme finder, Admissions connect, Faculty,
   Career story and Founders are off the page for now; their components and styles are still in the repo.) */
export default function Home() {
  return (
    <>
      <SiteNav />
      <Hero />
      <TenThings />
      <StudentStories />
      <LiveSessions />
      <Masterclasses />
      <DayAtMU />
      <FacultyMix />
      <OutcomesStory />
      <Abroad />
    </>
  );
}
