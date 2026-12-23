import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/site/Providers";

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=DM+Mono&family=Anton&family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Montserrat:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@0,700;1,700&family=Inter+Tight:wght@500;600;700;800&family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap";

export const metadata: Metadata = {
  title: "Masters' Union University — Gurugram",
  description:
    "Masters' Union University is a university where the people running the companies teach the classes.",
  openGraph: {
    title: "Masters' Union University — Gurugram",
    description:
      "Learn by doing at Masters' Union, where industry leaders mentor the next generation of CEOs, founders and operators.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={FONTS_HREF} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
