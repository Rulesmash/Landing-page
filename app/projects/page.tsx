import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio of Nodewise hardware. Surya Suresh keeps the studio on retainer for research and development at Exotic Innovations. Product details stay unpublished.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="content" tabIndex={-1}>
      <Portfolio />
      <SiteFooter />
    </main>
  );
}
