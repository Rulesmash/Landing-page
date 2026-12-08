import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";
import { SegmentPair } from "@/components/segment-pair";
import { practiceFacts, practiceLead, services } from "@/data/content";

export const metadata: Metadata = {
  title: "Practice",
  description:
    "Circuit research, schematic design, PCB design, enclosure prototypes, and firmware. Price follows the effort and the research.",
  alternates: { canonical: "/practice" },
};

export default function PracticePage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
      <section className="page-block" aria-labelledby="practice-heading">
        <div className="shell">
          <h1 id="practice-heading">Practice</h1>
          <p className="page-note">{practiceLead}</p>
          <p className="page-note">
            <Link className="text-link" href="/workflow">
              Read the engineering workflow
            </Link>
          </p>
          <div className="service-list">
            {services.map((item, index) => (
              <article
                className="service-line service-meter"
                id={item.title.toLowerCase().replaceAll(" ", "-")}
                key={item.title}
              >
                <SegmentPair value={String(index + 1).padStart(2, "0")} size="row" lit={index === 0} />
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="terms">
            {practiceFacts.map((item) => (
              <div key={item.title}>
                <h2>{item.title}</h2>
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
