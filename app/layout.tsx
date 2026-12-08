import type { Metadata, Viewport } from "next";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-500.css";
import "@fontsource/newsreader/latin-600.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/fira-sans/latin-400.css";
import "@fontsource/fira-sans/latin-500.css";
import "@fontsource/fira-sans/latin-600.css";
import "@fontsource/dseg14-classic/latin-400.css";
import "./globals.css";
import { Intro } from "@/components/intro";
import { SiteEffects } from "@/components/site-effects";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/header";
import { CONTACT_EMAIL, SITE_URL, STUDIO_NAME, studioDescription } from "@/data/site";



export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nodewise",
    template: "%s — Nodewise",
  },
  description: studioDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: STUDIO_NAME,
    title: STUDIO_NAME,
    description: studioDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const contract = `<!--
THESIS: Below the locked plates, the studio is a field meter. Six stages occupy fixed digit slots; absence is drawn as ghost segments. Refuses consultancy cards and paper editorial.
OWN-WORLD: Matte black #0A0A0A, LED red #FF3B30, amber #FFB400, scoreboard green #00FF66, ghost #1A1A1A. DSEG14 wordmark, CSS seven-segment digits, Fira Sans body, hairline housings.
STORY: A founder understands Nodewise engineers custom hardware so a manufacturer can build the next unit the same way. No hard CTA. Contact lives on About.
FIRST VIEWPORT: Existing hero plates and tools marquee unchanged. Header is a meter bezel with a segment wordmark; desktop uses chip nav with dropdowns, phones use a Menu drawer. After the strip, the Surya reading. The six-stage totem lives on /workflow.
FORM: Field-Meter Segments, challenger signals-instruments-seven-segment-alarm-clock, seed 8765f3ea reroll 1, Totem composition.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" as="image" href="/process/pcb-poster.jpg" fetchPriority="high" />
      </head>
      <body>
        <template dangerouslySetInnerHTML={{ __html: contract }} />
        <noscript>
          <style>{`.intro{display:none!important}.brand-mark{opacity:1!important}html{overflow:auto!important}`}</style>
        </noscript>
        <Intro />
        <SiteEffects />
        <div id="page-root">
          <a className="skip" href="#content">
            Skip to content
          </a>
          <SiteHeader />
          {children}
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: STUDIO_NAME,
            url: SITE_URL,
            email: CONTACT_EMAIL,
            description: studioDescription,
          }}
        />
      </body>
    </html>
  );
}
