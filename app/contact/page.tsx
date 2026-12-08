import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";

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
        <ContactSection />
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
