import { CONTACT_EMAIL } from "@/data/site";
import { MeterWord } from "./segment-pair";
import { SiteNav } from "./site-nav";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <p className="footer-name">
            <MeterWord>NODEWISE</MeterWord>
          </p>
          <p className="footer-promo">
            The hardware studio. Custom hardware engineered so a manufacturer can
            build the next unit the same way.
          </p>
        </div>
        <SiteNav className="footer-nav" label="Footer" />
        <div className="footer-contact">
          <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <p className="legal">© {new Date().getFullYear()} Nodewise</p>
        </div>
      </div>
    </footer>
  );
}
