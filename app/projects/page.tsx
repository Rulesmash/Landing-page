import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { Portfolio } from "@/components/portfolio";
import { PageFrame } from "@/components/site-sidebar";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Nodewise hardware and firmware portfolio: Solar BMS Smart IoT Tracker, Solar BMS Mini-SCADA React Native App, Industrial Dryer Controller Board, and Exotic Innovations R&D.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <Portfolio />
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
