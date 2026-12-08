import type { Metadata, Viewport } from "next";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-500.css";
import "@fontsource/newsreader/latin-600.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-500.css";
import "@fontsource/source-sans-3/latin-600.css";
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
  themeColor: "#1c2430",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const contract = `<!--
THESIS: The hero is the hardware. Under the tool strip, a paper floor names the engagement, the practice, and one project. No metrics and no project-start button.
OWN-WORLD: Newsreader for titles, Source Sans 3 for text. Warm paper page, ink type, forest header and footer. One copper accent.
STORY: Nodewise is a hardware studio. Custom hardware is engineered so a manufacturer can build the next unit. Practice names circuits, schematics, boards, enclosures, and firmware, and how revisions, support, and price work. Projects is the portfolio. Surya Suresh of Exotic Innovations keeps the studio on retainer for research and development. Product details stay unpublished. Blog is a catalog of studio notes with its own titles and article schema. About names the studio, how engagements work, and contact@nodewise.cc.
FIRST VIEWPORT: Logo and name at the left, page links at the right. Hero plates fill the frame. Copy sits on the plate. Previous and Next stay on the edges. The tool strip follows.
FORM: Redesign of every surface except the hero plates and the tools marquee.
FINISH: Markdown design files were removed. Do not recreate them.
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
