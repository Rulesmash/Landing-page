import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { FoldText } from "@/components/fold-text";
import { SegmentPair } from "@/components/segment-pair";
import { PageFrame } from "@/components/site-sidebar";
import { offerings, offeringsLead } from "@/data/content";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "PCB design, schematic development, end to end product design, product testing, firmware development, and NDA-held work.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Nodewise",
    description: offeringsLead,
    url: `${SITE_URL}/services`,
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <section className="page-block" aria-labelledby="services-heading">
          <div className="shell">
            <h1 id="services-heading">
              <FoldText trigger="mount">Services</FoldText>
            </h1>
            <p className="page-note">{offeringsLead}</p>

            <div className="service-grid">
              {offerings.map((item, index) => (
                <article className="service-card" id={item.id} key={item.id}>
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
                        href={`/contact?service=${item.id}`}
                      >
                        Request {item.title} →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="page-actions">
              <Link className="text-link text-link-primary" href="/contact">
                Contact the studio
              </Link>
              <Link className="text-link" href="/workflow">
                View our workflow
              </Link>
            </div>
          </div>
        </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
