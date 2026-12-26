import { Suspense } from "react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { FoldText } from "@/components/fold-text";
import { LinkedInIcon, MailIcon } from "@/components/icons";
import { practiceFacts } from "@/data/content";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/site";

export function ContactSection({ headingAs = "h1" }: { headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;

  return (
    <section className="page-block" aria-labelledby="contact-heading">
      <div className="shell">
        <Heading id="contact-heading">
          <FoldText trigger={headingAs === "h1" ? "mount" : "scroll"}>Contact</FoldText>
        </Heading>
        <p className="page-note">
          Select the hardware or software services that fit your build, or specify
          custom requirements. Inquiries route directly to {CONTACT_EMAIL}.
        </p>
        <div className="contact-layout">
          <div className="contact-panel">
            <Suspense fallback={<div className="contact-loading">Loading form...</div>}>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="contact-aside" aria-label="Studio contact details">
            <div className="contact-card">
              <h2>Direct email &amp; social</h2>
              <p>Prefer your own mail client, sending schematics directly, or connecting on LinkedIn?</p>
              <div className="contact-card-links">
                <a className="text-link icon-link" href={`mailto:${CONTACT_EMAIL}`}>
                  <MailIcon size={16} />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <a
                  className="text-link icon-link"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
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
  );
}
