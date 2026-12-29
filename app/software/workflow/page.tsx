import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { FoldText } from "@/components/fold-text";
import { SegmentPair } from "@/components/segment-pair";
import { PageFrame } from "@/components/site-sidebar";
import { Studio } from "@/components/studio";
import {
  softwarePracticeFacts,
  softwarePracticeLead,
  softwareServices,
  softwareStages,
} from "@/data/software";

export const metadata: Metadata = {
  title: "Software Workflow",
  description:
    "Define, Architect, Prove, Build, Validate, and Hand off. Structured software engineering for ERPs, CRMs, SaaS, AI workflows, and IoT platforms.",
  alternates: { canonical: "/software/workflow" },
};

export default function SoftwareWorkflowPage() {
  return (
    <main id="content" tabIndex={-1}>
      <Studio showCta={false} stages={softwareStages} instantScroll />
      <PageFrame>
        <section className="page-block" aria-labelledby="software-workflow-heading">
          <div className="shell">
            <h2 id="software-workflow-heading">
              <FoldText>Our workflow</FoldText>
            </h2>
            <p className="page-note">{softwarePracticeLead}</p>
            <div className="service-list">
              {softwareServices.map((item, index) => (
                <article
                  className="service-line service-meter"
                  id={item.id}
                  key={item.id}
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
              {softwarePracticeFacts.map((item) => (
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
