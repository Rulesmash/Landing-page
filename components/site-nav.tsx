"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavLink = {
  href: string;
  label: string;
  items?: { href: string; label: string }[];
};

export const footerLinks: NavLink[] = [
  { href: "/practice", label: "Our workflow" },
  { href: "/services", label: "Services" },
  { href: "/workflow", label: "Workflow" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const headerLinks: NavLink[] = [
  {
    href: "/practice",
    label: "Our workflow",
    items: [
      { href: "/workflow", label: "Engineering workflow" },
      { href: "/practice#circuit-research", label: "Circuit research" },
      { href: "/practice#schematic-design", label: "Schematic design" },
      { href: "/practice#pcb-design", label: "PCB design" },
      { href: "/practice#enclosure-prototypes", label: "Enclosure prototypes" },
      { href: "/practice#firmware", label: "Firmware" },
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
  const menus = className === "header-nav";
  const rail = className === "site-sidebar";
  const links = menus || rail ? headerLinks : footerLinks;

  function isCurrent(href: string) {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      (href === "/practice" && pathname === "/workflow")
    );
  }

  return (
    <nav className={className} aria-label={label}>
      {links.map((link) => {
        const current = isCurrent(link.href);
        if (rail) {
          return (
            <div key={link.href} className="side-block">
              <Link href={link.href} aria-current={current ? "page" : undefined} onClick={onNavigate}>
                {link.label}
              </Link>
              {link.items ? (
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
                <Link key={item.href} href={item.href} onClick={onNavigate}>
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
