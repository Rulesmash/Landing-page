import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { projectFacts, projectLater } from "@/data/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ESP32 firmware for Surya, of Exotic Innovations and Exotic Magic. Written and delivered without a meeting in person.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="content" tabIndex={-1}>
      <section className="page-block" aria-labelledby="project-heading">
        <div className="shell">
          <h1 id="project-heading">ESP32 firmware</h1>
          <p className="page-note">Surya, Exotic Innovations and Exotic Magic</p>
          <div className="fact-grid">
            {projectFacts.map((item) => (
              <article key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.detail}</p>
              </article>
            ))}
            <article>
              <h2>Next</h2>
              <p>{projectLater}</p>
            </article>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
