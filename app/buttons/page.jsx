import ButtonLab from '@/components/lab/ButtonLab';
import '@/styles/lab/buttons.css';

/* Button lab: every button animation side by side, numbered, so the ones to keep can be picked
   and moved into DESIGN-SYSTEM.md. Not linked from the home page; open /buttons. */
export const metadata = { title: "Button lab · Masters' Union" };

export default function ButtonsPage() {
  return <ButtonLab />;
}
