"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavLink = {
  href: string;
  label: string;
  items?: { href: string; label: string }[];
};

export const footerLinks: NavLink[] = [
  { href: "/software", label: "Software" },
  { href: "/workflow", label: "Workflow" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const softwareFooterLinks: NavLink[] = [
  { href: "/", label: "Hardware" },
  { href: "/software/workflow", label: "Workflow" },
  { href: "/software/services", label: "Services" },
  { href: "/software/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact?studio=software", label: "Contact" },
];

export const headerLinks: NavLink[] = [
  {
    href: "/software",
    label: "Software",
    items: [
      { href: "/software", label: "Software studio" },
      { href: "/software/services", label: "Software services" },
      { href: "/software/workflow", label: "Software workflow" },
      { href: "/software/projects", label: "Software projects" },
    ],
  },
  {
    href: "/workflow",
    label: "Workflow",
    items: [
      { href: "/workflow", label: "Engineering workflow" },
      { href: "/workflow#circuit-research", label: "Circuit research" },
      { href: "/workflow#schematic-design", label: "Schematic design" },
      { href: "/workflow#pcb-design", label: "PCB design" },
      { href: "/workflow#enclosure-prototypes", label: "Enclosure prototypes" },
      { href: "/workflow#firmware", label: "Firmware" },
    ],
  },
  {
    href: "/services",
    label: "Services",
    items: [
      { href: "/services#pcb-design", label: "PCB design" },
      { href: "/services#schematic-development", label: "Schematic development" },
      { href: "/services#end-to-end-product-design", label: "End to end product design" },
      { href: "/services#product-testing", label: "Product testing" },
      { href: "/services#firmware-development", label: "Firmware development" },
      { href: "/services#nda", label: "NDA" },
    ],
  },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  {
    href: "/about",
    label: "About",
    items: [
      { href: "/about#studio", label: "The studio" },
      { href: "/about#team", label: "Team" },
      { href: "/about#engagements", label: "Engagements" },
      { href: "/about#contact", label: "Contact" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

export const softwareHeaderLinks: NavLink[] = [
  {
    href: "/",
    label: "Hardware",
    items: [
      { href: "/", label: "Hardware studio" },
      { href: "/workflow", label: "Hardware workflow" },
      { href: "/services", label: "Hardware services" },
      { href: "/projects", label: "Hardware projects" },
    ],
  },
  {
    href: "/software/workflow",
    label: "Workflow",
    items: [
      { href: "/software/workflow", label: "Software workflow" },
      { href: "/software/workflow#business-automation", label: "Business automation" },
      { href: "/software/workflow#custom-erp", label: "Custom ERP & ops" },
      { href: "/software/workflow#crm-platforms", label: "CRM & customer tools" },
      { href: "/software/workflow#saas-microsaas", label: "SaaS & microSaaS" },
      { href: "/software/workflow#ai-integration", label: "AI integration" },
      { href: "/software/workflow#custom-software-tools", label: "Custom internal tools" },
      { href: "/software/workflow#iot-embedded-software", label: "IoT & embedded software" },
    ],
  },
  {
    href: "/software/services",
    label: "Services",
    items: [
      { href: "/software/services#business-automation", label: "Business automation" },
      { href: "/software/services#custom-erp", label: "Custom ERP & ops" },
      { href: "/software/services#crm-platforms", label: "CRM & customer tools" },
      { href: "/software/services#saas-microsaas", label: "SaaS & microSaaS" },
      { href: "/software/services#ai-integration", label: "AI integration" },
      { href: "/software/services#custom-software-tools", label: "Custom business tools" },
      { href: "/software/services#iot-embedded-software", label: "IoT & embedded software" },
    ],
  },
  { href: "/software/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  {
    href: "/about",
    label: "About",
    items: [
      { href: "/about#studio", label: "The studio" },
      { href: "/about#team", label: "Team" },
      { href: "/about#engagements", label: "Engagements" },
      { href: "/about#contact", label: "Contact" },
    ],
  },
  { href: "/contact?studio=software", label: "Contact" },
];

export function SiteNav({
  className,
  label,
  onNavigate,
}: {
  className?: string;
  label: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [openSection, setOpenSection] = useState<string | null>(null);
  const menus = className === "header-nav";
  const rail = className === "site-sidebar";
  const isSoftware = pathname === "/software" || pathname.startsWith("/software/");
  const links =
    menus || rail
      ? isSoftware
        ? softwareHeaderLinks
        : headerLinks
      : isSoftware
        ? softwareFooterLinks
        : footerLinks;

  function isCurrent(href: string) {
    const clean = href.split("?")[0];
    if (clean === "/") return pathname === "/";
    return (
      pathname === clean ||
      pathname.startsWith(`${clean}/`) ||
      (clean === "/workflow" && pathname === "/practice")
    );
  }

  return (
    <nav className={className} aria-label={label}>
      {links.map((link) => {
        const current = isCurrent(link.href);
        if (rail) {
          const expanded = openSection === link.href;
          return (
            <div key={link.href} className="side-block">
              <div className="side-block-head">
                <Link href={link.href} aria-current={current ? "page" : undefined} onClick={onNavigate}>
                  {link.label}
                </Link>
                {link.items ? (
                  <button
                    type="button"
                    className="side-toggle"
                    aria-expanded={expanded}
                    aria-label={`${expanded ? "Collapse" : "Expand"} ${link.label} menu`}
                    onClick={() => setOpenSection(expanded ? null : link.href)}
                  >
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                      <path
                        d="M5.5 7.5 10 12l4.5-4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ) : null}
              </div>
              {link.items && expanded ? (
                <div className="side-sub" role="group" aria-label={link.label}>
                  {link.items.map((item) => (
                    <Link key={item.href} href={item.href} onClick={onNavigate}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          );
        }
        const top = (
          <Link href={link.href} aria-current={current ? "page" : undefined} onClick={onNavigate}>
            {link.label}
            {menus && link.items ? <span className="nav-caret" aria-hidden="true" /> : null}
          </Link>
        );
        if (!menus || !link.items) {
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
            >
              {link.label}
            </Link>
          );
        }
        return (
          <div key={link.href} className="nav-item">
            {top}
            <div className="nav-menu" role="group" aria-label={link.label}>
              {link.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    if (isSoftware) {
                      (e.currentTarget as HTMLElement).blur();
                    }
                    onNavigate?.();
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
