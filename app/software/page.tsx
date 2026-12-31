import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/faq";
import { FoldText } from "@/components/fold-text";
import { SiteFooter } from "@/components/footer";
import { GradualBlur } from "@/components/gradual-blur";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { Marquee } from "@/components/marquee";
import { OrbitImages } from "@/components/orbit-images";
import { PageFrame } from "@/components/site-sidebar";
import { StarBorder } from "@/components/star-border";
import { Voices } from "@/components/voices";
import { SITE_URL, STUDIO_NAME } from "@/data/site";
import {
  softwareFaqs,
  softwareServices,
  softwareSlides,
  softwareStudioDescription,
  softwareTestimonials,
  softwareTools,
} from "@/data/software";

export const metadata: Metadata = {
  title: "Software Studio | Custom ERP, CRM, SaaS, AI & IoT Software",
  description: softwareStudioDescription,
  keywords: [
    "custom ERP development",
    "CRM development",
    "SaaS product engineering",
    "microSaaS",
    "AI workflow automation",
    "business automation",
    "custom internal tools",
    "IoT software",
    "embedded firmware",
    "React Native SCADA",
    "Nodewise Software",
  ],
  alternates: { canonical: "/software" },
  openGraph: {
    title: `${STUDIO_NAME} Software Studio | Custom Business & IoT Software`,
    description: softwareStudioDescription,
    url: `${SITE_URL}/software`,
    type: "website",
  },
};

export default function SoftwareHomePage() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero slides={softwareSlides} ariaLabel="Software studio work" fit="software" />
      <Marquee items={softwareTools} heading="Software tools and stack used" />
      <PageFrame>
        <section className="home-overview" aria-labelledby="software-overview-heading">
          <div className="shell">
            <div className="home-overview-head">
              <p className="home-eyebrow">Software engineering studio</p>
              <h1 id="software-overview-heading">
                <FoldText>Business systems and connected software, built to own</FoldText>
              </h1>
              <p className="home-lead">
                Nodewise Software engineers custom ERPs, CRMs, SaaS products, AI workflows, and
                hardware-connected IoT software — replacing manual spreadsheets with reliable
                operations and complete source ownership.
              </p>
              <div className="home-overview-actions">
                <StarBorder
                  as={Link}
                  href="/software/projects"
                  color="#FF4D42"
                  speed="4.5s"
                  thickness={1.5}
                  innerClassName="text-link text-link-primary gradual-blur-btn"
                >
                  <span className="gradual-blur-btn-label">View software works</span>
                  <GradualBlur
                    target="parent"
                    position="bottom"
                    height="65%"
                    strength={1.4}
                    divCount={5}
                    curve="bezier"
                    exponential
                    zIndex={1}
                    className="gradual-blur-btn-fx"
                  />
                </StarBorder>
                <Link className="text-link" href="/software/workflow">
                  Explore our workflow
                </Link>
              </div>
              <div className="home-overview-quote">
                <Link className="text-link home-quote-btn" href="/contact?quote=1&studio=software">
                  Request instant quote
                </Link>
              </div>
              <p className="home-studio-bridge">
                Need custom PCBs, enclosures, or hardware engineering?{" "}
                <Link href="/">Visit Nodewise Hardware Studio →</Link>
              </p>
            </div>
            <OrbitImages items={softwareServices} hoverSpeed={0} directNavigate />
          </div>
        </section>
        <Voices items={softwareTestimonials} />
        <FaqSection
          items={softwareFaqs}
          lead="Common questions about scope, integrations, source ownership, and support."
          contactHref="/contact?studio=software"
        />
      </PageFrame>
      <SiteFooter />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: softwareFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
    </main>
  );
}
