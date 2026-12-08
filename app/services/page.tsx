import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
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
            <h1 id="services-heading">Services</h1>
            <p className="page-note">{offeringsLead}</p>
            <div className="service-list">
              {offerings.map((item) => (
                <article className="service-line" id={item.id} key={item.id}>
                  <h2>{item.title}</h2>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
            <Link className="text-link" href="/practice">
              View the practice
            </Link>
          </div>
        </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
