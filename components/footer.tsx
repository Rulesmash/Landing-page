"use client";

import { usePathname } from "next/navigation";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/site";
import { LinkedInIcon, MailIcon } from "./icons";
import { MeterWord } from "./segment-pair";
import { SiteNav } from "./site-nav";

export function SiteFooter() {
  const pathname = usePathname();
  const isSoftware = pathname === "/software" || pathname.startsWith("/software/");

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <p className="footer-name">
            <MeterWord>NODEWISE</MeterWord>
          </p>
          <p className="footer-promo">
            {isSoftware
              ? "The software studio. Custom ERPs, CRMs, SaaS, AI workflows, and connected IoT software built to own."
              : "The hardware studio. Custom hardware engineered so a manufacturer can build the next unit the same way."}
          </p>
        </div>
        <SiteNav className="footer-nav" label="Footer" />
        <div className="footer-contact">
          <div className="footer-links">
            <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>
              <MailIcon size={15} />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              className="footer-social"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nodewise on LinkedIn"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
          <p className="legal">© {new Date().getFullYear()} Nodewise</p>
        </div>
      </div>
    </footer>
  );
}
