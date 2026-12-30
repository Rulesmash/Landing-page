import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Portfolio } from "@/components/portfolio";
import { PageFrame } from "@/components/site-sidebar";
import { folioProjects, softwareFolioLead } from "@/data/projects";
import { SITE_URL, STUDIO_NAME } from "@/data/site";

export const metadata: Metadata = {
  title: "Software Projects",
  description:
    "Nodewise software and connected IoT projects: Solar BMS Mini SCADA React Native app, Whitebull equity research desk, Rupee Rise Ventures, and Titan Residences 3D showcase.",
  alternates: { canonical: "/software/projects" },
  openGraph: {
    title: "Software Projects | Nodewise",
    description: softwareFolioLead,
    url: `${SITE_URL}/software/projects`,
    type: "website",
  },
};

export default function SoftwareProjectsPage() {
  const softwareItems = folioProjects.filter(
    (p) => p.studio === "software" || p.studio === "hybrid",
  );

  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <Portfolio
          initialStudio="software"
          heading="Software Projects"
          lead={softwareFolioLead}
        />
      </PageFrame>
      <SiteFooter />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Software Projects | ${STUDIO_NAME}`,
          url: `${SITE_URL}/software/projects`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: softwareItems.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              description: project.pitch,
              url: `${SITE_URL}/software/projects#${project.slug}`,
            })),
          },
        }}
      />
    </main>
  );
}
