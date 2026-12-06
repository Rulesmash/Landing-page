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
  title: {
    default: "Nodewise",
    template: "%s — Nodewise",
  },
  description:
    "The Nodewise hardware studio. Custom hardware engineered so a manufacturer can build it in quantity.",
};

export const viewport: Viewport = {
  themeColor: "#1a1d22",
  width: "device-width",
  initialScale: 1,
};

const contract = `<!--
THESIS: The hero is the hardware. Under the tool strip, a paper floor names the engagement, the practice, and one project. No metrics and no project-start button.
OWN-WORLD: Charcoal header, hero, project bar, and footer. Cool paper for the work. Ink type, one deep blue for the stage index and paper focus. Tool marks stay on the light strip. Hanken Grotesk. The mark gradient stays on the logo.
STORY: Nodewise is a hardware studio. Custom hardware is engineered so a manufacturer can build the next unit. Practice names circuits, schematics, boards, enclosures, and firmware, and how revisions, support, and price work. Projects publishes ESP32 firmware for Surya. Contact stays unpublished.
FIRST VIEWPORT: Logo and name at the left, page links at the right. Hero plates fill the frame. Copy sits on the plate. Previous and Next stay on the edges. The tool strip follows.
FORM: Redesign of every surface except the hero plates and the tools marquee.
FINISH: Markdown design files were removed. Do not recreate them.
-->`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.className} data-scroll-behavior="smooth">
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
