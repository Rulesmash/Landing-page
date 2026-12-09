import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { FoldText } from "@/components/fold-text";
import { LinkedInIcon, MailIcon } from "@/components/icons";
import { PageFrame } from "@/components/site-sidebar";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nodewise is a hardware studio. Engagements run from the circuit to a package a manufacturer can build. Surya Suresh keeps the studio on retainer for Exotic Innovations.",
  alternates: { canonical: "/about" },
};

const team = [
  {
    name: "Induchoodan V S",
    role: "CTO and Software Lead",
    href: "https://www.linkedin.com/in/induchoodan-v-s-027513291",
  },
  {
    name: "Aalif Mohammad R S",
    role: "CEO and Hardware Lead",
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
    body: `Write to ${CONTACT_EMAIL}.`,
  },
];

export default function AboutPage() {
  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
      <section className="page-block" aria-labelledby="about-heading">
        <div className="shell">
          <h1 id="about-heading">
            <FoldText trigger="mount">About</FoldText>
          </h1>
          <p className="page-note">
            A hardware studio for units that have to be built again, the same way.
          </p>
          <div className="service-list">
            <article className="service-line" id="team">
              <h2>Team</h2>
              <div>
                <p>Led by the founders.</p>
                <ul className="person-list">
                  {team.map((person) => (
                    <li key={person.href}>
                      <a className="glare person-link" href={person.href} target="_blank" rel="noreferrer">
                        <span className="person-meta">
                          <span className="person-name">{person.name}</span>
                          <span className="person-role">{person.role}</span>
                        </span>
                        <span className="person-ext">LinkedIn</span>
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
          <div className="page-actions">
            <Link className="text-link text-link-primary" href="/contact">
              Contact the studio
            </Link>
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
      </section>
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
