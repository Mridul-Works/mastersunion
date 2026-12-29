import '@/styles/tokens.css';
import '@/styles/sections/base.css';
import '@/styles/sections/tt.css';
import '@/styles/sections/sx.css';   // student stories (dark); the old light version, st.css, is no longer used
import '@/styles/sections/os.css';   // outcomes story: placed · why (light) · build (dark), after faculty
import '@/styles/sections/ab.css';   // terms abroad: partner schools and companies (light), after the outcomes story
import '@/styles/sections/fm.css';   // faculty (dark, one screen, drawn scribble), after a day at MU
import '@/styles/sections/ls.css';   // live sessions & campus events, after student stories
import '@/styles/sections/pf.css';
import '@/styles/sections/ev.css';
import '@/styles/sections/fa.css';
import '@/styles/sections/mc.css';
import '@/styles/sections/dy.css';
import '@/styles/sections/cs.css';
import '@/styles/sections/fj.css';
import '@/styles/sections/pg.css';   // programmes (light), after the hero
import '@/styles/sections/pg-glass.css';   // its 3D glass finish
import '@/styles/theme.css';
import '@/styles/components/buttons.css';
import '@/styles/components/nav.css';
import '@/styles/sections/au.css';     // about us page (components/sections/AboutUs.jsx)     // site navbar (components/sections/SiteNav.jsx)
import ButtonFx from '@/components/ButtonFx';

export const metadata = {
  title: "Masters' Union — Learn by Doing",
  description: "You don't study business here. You run one.",
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://files.unionstack.link" crossOrigin="" />
        {/* Fraunces (Regular / Italic). Galano Grotesque is declared in styles/tokens.css */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&display=swap"
        />
        {/* FONT TRIAL (temporary): the four options for the hero, picked with ?font=a|b|c|d. Remove once one is chosen. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Manrope:wght@400;500;600&family=Syne:wght@500;600;700;800&display=swap"
        />
      </head>
      <body>{children}<ButtonFx /></body>
    </html>
  );
}
