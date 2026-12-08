import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";
import { CONTACT_EMAIL } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nodewise is a hardware studio. Engagements run from the circuit to a package a manufacturer can build. Surya Suresh keeps the studio on retainer for Exotic Innovations.",
  alternates: { canonical: "/about" },
};

const engineers = [
  {
    name: "Induchoodan V S",
    href: "https://www.linkedin.com/in/induchoodan-v-s-027513291",
  },
  {
    name: "Aalif Mohammad R S",
    href: "https://www.linkedin.com/in/aalif-mohammad-r-s",
  },
];

const sections = [
  {
    id: "studio",
    title: "The studio",
    body: "Nodewise designs custom hardware so a manufacturer can build the next unit the same way. The work covers the circuit, the board, the enclosure, and firmware when the electronics depend on it.",
  },
  {
    id: "engagements",
    title: "Engagements",
    body: "An engagement is scoped around the effort and the research. Revisions continue a released design. Support is agreed with the work, not added as a standing rate.",
  },
  {
    id: "contact",
    title: "Contact",
    body: `Write to ${CONTACT_EMAIL}. Surya Suresh keeps the studio on retainer and we hold a major research and development role at Exotic Innovations. The products from that work are not published.`,
  },
];

export default function AboutPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
      <section className="page-block" aria-labelledby="about-heading">
        <div className="shell">
          <h1 id="about-heading">About</h1>
          <p className="page-note">
            A hardware studio for units that have to be built again, the same way.
          </p>
          <div className="service-list">
            <article className="service-line" id="engineering">
              <h2>Engineering</h2>
              <div>
                <p>Engineering is led by the founders.</p>
                <ul className="person-list">
                  {engineers.map((person) => (
                    <li key={person.href}>
                      <a className="glare person-link" href={person.href} target="_blank" rel="noreferrer">
                        {person.name}
                        <span>LinkedIn</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            {sections.map((section) => (
              <article className="service-line" id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
            Contact the studio
          </a>
        </div>
      </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
