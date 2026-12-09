import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { FoldText } from "@/components/fold-text";
import { PageFrame } from "@/components/site-sidebar";
import { SegmentPair } from "@/components/segment-pair";
import { Studio } from "@/components/studio";
import { practiceFacts, practiceLead, services } from "@/data/content";

export const metadata: Metadata = {
  title: "Workflow",
  description:
    "Define, Architect, Prove, Design the parts, Manufacture, and Hand off. Circuit research, schematic design, PCB design, enclosure prototypes, and firmware.",
  alternates: { canonical: "/workflow" },
};

export default function WorkflowPage() {
  return (
    <main id="content" tabIndex={-1}>
      <Studio showCta={false} />
      <PageFrame>
        <section className="page-block" aria-labelledby="workflow-heading">
          <div className="shell">
            <h2 id="workflow-heading">
              <FoldText>Our workflow</FoldText>
            </h2>
            <p className="page-note">{practiceLead}</p>
            <div className="service-list">
              {services.map((item, index) => (
                <article
                  className="service-line service-meter"
                  id={item.title.toLowerCase().replaceAll(" ", "-")}
                  key={item.title}
                >
                  <SegmentPair value={String(index + 1).padStart(2, "0")} size="row" lit />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="terms">
              {practiceFacts.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
