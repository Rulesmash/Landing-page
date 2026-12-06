import { CONTACT_LINE, footerLine } from "@/data/content";
import { SiteNav } from "./site-nav";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-name">Nodewise</p>
        <p className="footer-line">{footerLine}</p>
        <SiteNav className="footer-nav" label="Footer" />
        <p className="contact-slot">{CONTACT_LINE}</p>
        <p className="legal">© {new Date().getFullYear()} Nodewise</p>
      </div>
    </footer>
  );
}
