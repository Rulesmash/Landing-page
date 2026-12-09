import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Portfolio } from "@/components/portfolio";
import { PageFrame } from "@/components/site-sidebar";
import { folioProjects } from "@/data/projects";
import { SITE_URL, STUDIO_NAME } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Nodewise hardware and firmware projects: Solar BMS Smart IoT Tracker, Solar BMS Mini SCADA React Native App, Industrial Dryer Controller Board, and Exotic Innovations R&D.",
  keywords: [
    "Solar BMS Smart IoT Tracker",
    "BQ7693003 PCB",
    "ESP32-WROOM-32E-N4 BMS",
    "React Native SCADA",
    "WebSocket BMS app",
    "Industrial Dryer Controller PCB",
    "ATmega328P-PU controller",
    "Indian PCB manufacturing",
  ],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Nodewise",
    description:
      "Hardware and firmware projects including Solar BMS Smart IoT Tracker, Mini SCADA React Native App, and Industrial Dryer Controller Board.",
    url: `${SITE_URL}/projects`,
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <Portfolio />
      </PageFrame>
      <SiteFooter />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Projects | ${STUDIO_NAME}`,
          url: `${SITE_URL}/projects`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: folioProjects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              description: project.pitch,
              url: `${SITE_URL}/projects#${project.slug}`,
            })),
          },
        }}
      />
    </main>
  );
}
