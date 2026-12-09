import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/faq";
import { FoldText } from "@/components/fold-text";
import { GradualBlur } from "@/components/gradual-blur";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { Marquee } from "@/components/marquee";
import { OrbitImages } from "@/components/orbit-images";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";
import { StarBorder } from "@/components/star-border";
import { Voices } from "@/components/voices";
import { faqs, services } from "@/data/content";
import { STUDIO_NAME, studioDescription } from "@/data/site";

export const metadata: Metadata = {
  title: `${STUDIO_NAME} | Custom Hardware Engineering & PCB Design Studio`,
  description: studioDescription,
  keywords: [
    "custom hardware engineering",
    "PCB design",
    "schematic development",
    "enclosure design",
    "embedded firmware",
    "design for manufacture",
    "DFM",
    "hardware prototyping",
    "Nodewise",
  ],
  openGraph: {
    title: `${STUDIO_NAME} | Custom Hardware Engineering & PCB Design Studio`,
    description: studioDescription,
    type: "website",
  },
};

export default function Page() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero />
      <Marquee />
      <PageFrame>
        <section className="home-overview" aria-labelledby="home-overview-heading">
          <div className="shell">
            <div className="home-overview-head">
              <p className="home-eyebrow">Hardware engineering studio</p>
              <h1 id="home-overview-heading">
                <FoldText>Custom hardware engineering, ready for manufacturing</FoldText>
              </h1>
              <p className="home-lead">
                Nodewise partners with founders and product teams to take hardware from initial
                circuit design and PCB layout through custom enclosures, embedded firmware, and
                factory-ready production files.
              </p>
              <div className="home-overview-actions">
                <StarBorder
                  as={Link}
                  href="/projects"
                  color="#FF4D42"
                  speed="4.5s"
                  thickness={1.5}
                  innerClassName="text-link text-link-primary gradual-blur-btn"
                >
                  <span className="gradual-blur-btn-label">View our works</span>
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
                <Link className="text-link" href="/workflow">
                  Explore our workflow
                </Link>
              </div>
              <div className="home-overview-quote">
                <Link className="text-link home-quote-btn" href="/contact?quote=1">
                  Request instant quote
                </Link>
              </div>
            </div>
            <OrbitImages items={services} />
          </div>
        </section>
        <Voices />
        <FaqSection />
      </PageFrame>
      <SiteFooter />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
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
