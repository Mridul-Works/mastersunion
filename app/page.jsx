import SiteNav from '@/components/sections/SiteNav';
import Hero from '@/components/sections/Hero';
import Programmes from '@/components/sections/Programmes';

/* Hero (dark), then Programmes (light). The other sections are off the page for now;
   their components and styles are still in the repo (components/sections, styles/sections). */
export default function Home() {
  return (
    <>
      <SiteNav />
      <Hero />
      <Programmes />
    </>
  );
}
