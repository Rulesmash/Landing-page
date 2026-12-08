import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";
import { SegmentPair } from "@/components/segment-pair";
import { Studio } from "@/components/studio";
import { practiceFacts, practiceLead, services } from "@/data/content";

export const metadata: Metadata = {
  title: "Our workflow",
  description:
    "Circuit research, schematic design, PCB design, enclosure prototypes, and firmware. Price follows the effort and the research.",
  alternates: { canonical: "/practice" },
};

export default function PracticePage() {
  return (
    <main id="content" tabIndex={-1}>
      <Studio showCta={false} />
      <PageFrame>
        <section className="page-block" aria-labelledby="practice-heading">
          <div className="shell">
            <h2 id="practice-heading">Our workflow</h2>
            <p className="page-note">{practiceLead}</p>
            <div className="service-list">
              {services.map((item, index) => (
                <article
                  className="service-line service-meter"
                  id={item.title.toLowerCase().replaceAll(" ", "-")}
                  key={item.title}
                >
                  <SegmentPair value={String(index + 1).padStart(2, "0")} size="row" lit={index === 0} />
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
            <Link className="text-link" href="/projects">
              Exotic Innovations — Surya Suresh
            </Link>
          </div>
        </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
