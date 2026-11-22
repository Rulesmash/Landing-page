import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Intro } from "@/components/intro";
import { SiteHeader } from "@/components/header";

const hanken = localFont({
  src: [
    { path: "./fonts/hanken-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/hanken-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/hanken-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Nodewise",
  description:
    "Hardware R&D, mechatronics, IoT, and product design carried through to a production-ready package.",
};

export const viewport: Viewport = {
  themeColor: "#141618",
  width: "device-width",
  initialScale: 1,
};

const contract = `<!--
THESIS: A design record, not a slogan hero: process frame, work sequence, and the package a client leaves with. No metrics and no project-start button.
OWN-WORLD: Studio charcoal that deepens toward black as the page goes down. Off-white type, one board-blue accent for the active index and focus. Tool marks sit on light plates. Hanken Grotesk. The mark gradient stays on the logo.
STORY: The mark draws and docks in the header. The visitor learns Nodewise takes electronics, mechanics, firmware, and DFM through to a buildable package, sees the tools, the six stages, and the files each stage leaves. Contact stays an unpublished slot.
FIRST VIEWPORT: Full-bleed bands. Logo left, name centered. Hero copy sits up on a translucent panel over the plate. Previous and Next are quiet chevrons on the left and right edges. Tools, quality, and what clients receive follow, each step darker. Open field, then a centered footer.
FORM: Brief-pinned lab record from the wireframe and the written constraints. Seed 1460af72 does not override them.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.className}>
      <head>
        <link rel="preload" as="image" href="/process/pcb-poster.jpg" fetchPriority="high" />
      </head>
      <body>
        <template dangerouslySetInnerHTML={{ __html: contract }} />
        <noscript>
          <style>{`.intro{display:none!important}.brand-mark{opacity:1!important}html{overflow:auto!important}`}</style>
        </noscript>
        <Intro />
        <div id="page-root">
          <a className="skip" href="#content">
            Skip to content
          </a>
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
