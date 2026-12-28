import GradientLab from '@/components/lab/GradientLab';
import '@/styles/lab/gradients.css';

/* Gradient lab: the proposed Dawn Mist gradients next to the current tokens, each shown on a
   light and a dark surface. Not linked from the home page; open /gradients. */
export const metadata = { title: "Gradient lab · Masters' Union" };

export default function GradientsPage() {
  return <GradientLab />;
}
