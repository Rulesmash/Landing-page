import { CONTACT_LINE } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-name">Nodewise</p>
        <p>Hardware R&D, mechatronics, IoT, product design, and DFM.</p>
        <p className="contact-slot">{CONTACT_LINE}</p>
        <p className="legal">© {new Date().getFullYear()} Nodewise</p>
      </div>
    </footer>
  );
}
