import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { FoldText } from "@/components/fold-text";
import { PageFrame } from "@/components/site-sidebar";
import { offerings, offeringsLead } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "PCB design, schematic development, end to end product design, product testing, firmware development, and NDA-held work.",
  alternates: { canonical: "/services" },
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
            <div className="service-list">
              {offerings.map((item) => (
                <article className="service-line" id={item.id} key={item.id}>
                  <h2>{item.title}</h2>
                  <div className="service-detail">
                    <p>{item.detail}</p>
                    <Link className="service-inquire" href={`/contact?service=${item.id}`}>
                      Request this service
                    </Link>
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
