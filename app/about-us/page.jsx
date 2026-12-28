import SiteNav from '@/components/sections/SiteNav';
import AboutUs from '@/components/sections/AboutUs';

export const metadata = {
  title: "About us · Masters' Union University",
  description: "Masters' Union University, Gurugram: business taught by doing business. Our story, approach, leadership and recognition.",
};

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <AboutUs />
    </>
  );
}
