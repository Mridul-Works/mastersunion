import OutcomesStory from '@/components/sections/OutcomesStory';
import Abroad from '@/components/sections/Abroad';

/* Outcomes lab: the outcomes story and the terms-abroad section after it, for review. Not linked from the home page; open /outcomes. */
export const metadata = { title: "Outcomes lab · Masters' Union" };

export default function OutcomesPage() {
  return (
    <>
      <OutcomesStory />
      <Abroad />
    </>
  );
}
