import type { Metadata, Viewport } from "next";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-500.css";
import "@fontsource/newsreader/latin-600.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/fira-sans/latin-400.css";
import "@fontsource/fira-sans/latin-500.css";
import "@fontsource/fira-sans/latin-600.css";
import "@fontsource/dseg14-classic/latin-400.css";
import "./globals.css";
import { Intro } from "@/components/intro";
import { SiteEffects } from "@/components/site-effects";
import { TargetCursor } from "@/components/target-cursor";
import { ContactBubble } from "@/components/contact-bubble";
import { CursorGrid } from "@/components/cursor-grid";
import { GradualBlur } from "@/components/gradual-blur";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/header";
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL, STUDIO_NAME, studioDescription } from "@/data/site";



export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nodewise | Custom Hardware Engineering & PCB Design Studio",
    template: "%s | Nodewise",
  },
  description: studioDescription,
  applicationName: STUDIO_NAME,
  authors: [{ name: "Aalif Mohammad R S" }, { name: "Induchoodan V S" }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: STUDIO_NAME,
    title: "Nodewise | Custom Hardware Engineering & PCB Design Studio",
    description: studioDescription,
    images: [
      {
        url: "/process/pcb-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Nodewise custom PCB design and hardware engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nodewise | Custom Hardware Engineering & PCB Design Studio",
    description: studioDescription,
    images: ["/process/pcb-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f0efec",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" as="image" href="/process/pcb-poster.jpg" fetchPriority="high" />
      </head>
      <body>
        <noscript>
          <style>{`.intro{display:none!important}.brand-mark,.wordmark{opacity:1!important}html{overflow:auto!important}`}</style>
        </noscript>
        <Intro />
        <CursorGrid />
        <SiteEffects />
        <TargetCursor hideDefaultCursor hoverDuration={0.18} />
        <ContactBubble />
        <div id="page-root">
          <a className="skip" href="#content">
            Skip to content
          </a>
          <SiteHeader />
          {children}
        </div>
        <GradualBlur
          target="page"
          position="bottom"
          height="5rem"
          strength={2}
          divCount={6}
          curve="bezier"
          exponential
          hideAtBottom
          zIndex={35}
        />
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: STUDIO_NAME,
              url: SITE_URL,
              email: CONTACT_EMAIL,
              logo: `${SITE_URL}/icon.png`,
              sameAs: [LINKEDIN_URL],
              description: studioDescription,
              contactPoint: {
                "@type": "ContactPoint",
                email: CONTACT_EMAIL,
                contactType: "sales",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: STUDIO_NAME,
              url: SITE_URL,
              description: studioDescription,
            },
          ]}
        />
      </body>
    </html>
  );
}
