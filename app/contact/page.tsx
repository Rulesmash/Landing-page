import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";
import { practiceFacts } from "@/data/content";
import { CONTACT_EMAIL } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send hardware project requirements to Nodewise. Select from PCB design, schematic development, end to end product design, testing, firmware, NDA, or custom requirements.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <section className="page-block" aria-labelledby="contact-heading">
          <div className="shell">
            <h1 id="contact-heading">Contact</h1>
            <p className="page-note">
              Select the services that fit your hardware unit, or specify custom
              requirements. Inquiries route directly to {CONTACT_EMAIL}.
            </p>
            <div className="contact-layout">
              <div className="contact-panel">
                <Suspense fallback={<div className="contact-loading">Loading form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>
              <aside className="contact-aside" aria-label="Studio contact details">
                <div className="contact-card">
                  <h2>Direct email</h2>
                  <p>Prefer your own mail client or sending schematics directly?</p>
                  <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="contact-facts">
                  {practiceFacts.map((fact) => (
                    <div className="contact-fact" key={fact.title}>
                      <h3>{fact.title}</h3>
                      <p>{fact.detail}</p>
                    </div>
                  ))}
                  <div className="contact-fact">
                    <h3>NDA</h3>
                    <p>
                      Unpublished work stays unpublished. Engagements can be held
                      under NDA.
                    </p>
                  </div>
                </div>
                <p className="contact-aside-link">
                  <Link href="/workflow">Read the six-stage engineering workflow</Link>
                </p>
              </aside>
            </div>
          </div>
        </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
