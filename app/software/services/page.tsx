import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { FoldText } from "@/components/fold-text";
import { SegmentPair } from "@/components/segment-pair";
import { PageFrame } from "@/components/site-sidebar";
import { SITE_URL } from "@/data/site";
import { softwareOfferings, softwareOfferingsLead } from "@/data/software";

export const metadata: Metadata = {
  title: "Software Services",
  description:
    "Business automation, custom ERP & operations platforms, CRM systems, SaaS & microSaaS, AI integrations, custom dashboards, and hardware/IoT software.",
  alternates: { canonical: "/software/services" },
  openGraph: {
    title: "Software Services | Nodewise",
    description: softwareOfferingsLead,
    url: `${SITE_URL}/software/services`,
    type: "website",
  },
};

export default function SoftwareServicesPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <section className="page-block" aria-labelledby="software-services-heading">
          <div className="shell">
            <h1 id="software-services-heading">
              <FoldText trigger="mount">Software Services</FoldText>
            </h1>
            <p className="page-note">{softwareOfferingsLead}</p>

            <div className="service-grid">
              {softwareOfferings.map((item, index) => (
                <article
                  className={
                    item.pillar === "iot" ? "service-card service-card-wide" : "service-card"
                  }
                  id={item.id}
                  key={item.id}
                >
                  <div className="service-card-media">
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  </div>
                  <div className="service-card-body">
                    <div className="service-card-head">
                      <SegmentPair
                        value={String(index + 1).padStart(2, "0")}
                        size="row"
                        lit
                      />
                      <h2>{item.title}</h2>
                    </div>
                    <p className="service-card-summary">{item.detail}</p>
                    <p className="service-card-elaborated">{item.elaborated}</p>
                    <ul className="service-card-deliverables">
                      {item.deliverables.map((del) => (
                        <li key={del}>{del}</li>
                      ))}
                    </ul>
                    <div className="service-card-actions">
                      <Link
                        className="text-link text-link-primary service-card-btn"
                        href={`/contact?service=${item.id}&studio=software`}
                      >
                        Request {item.title} →
                      </Link>
                      {item.relatedHref && item.relatedLabel ? (
                        <Link className="service-card-secondary-link" href={item.relatedHref}>
                          {item.relatedLabel} →
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="page-actions">
              <Link className="text-link text-link-primary" href="/contact?studio=software">
                Contact the studio
              </Link>
              <Link className="text-link" href="/software/workflow">
                View our workflow
              </Link>
              <Link className="text-link" href="/services">
                Hardware services
              </Link>
            </div>
          </div>
        </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
