"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const dockLinks = [
  { href: "/practice", label: "Practice" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export const footerLinks = [
  { href: "/practice", label: "Practice" },
  { href: "/workflow", label: "Workflow" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

const headerLinks: { href: string; label: string; items?: { href: string; label: string }[] }[] = [
  {
    href: "/practice",
    label: "Practice",
    items: [
      { href: "/workflow", label: "Engineering workflow" },
      { href: "/practice#circuit-research", label: "Circuit research" },
      { href: "/practice#schematic-design", label: "Schematic design" },
      { href: "/practice#pcb-design", label: "PCB design" },
      { href: "/practice#enclosure-prototypes", label: "Enclosure prototypes" },
      { href: "/practice#firmware", label: "Firmware" },
    ],
  },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  {
    href: "/about",
    label: "About",
    items: [
      { href: "/about#studio", label: "The studio" },
      { href: "/about#engineering", label: "Engineering" },
      { href: "/about#engagements", label: "Engagements" },
      { href: "/about#contact", label: "Contact" },
    ],
  },
];

export function SiteNav({ className, label }: { className?: string; label: string }) {
  const pathname = usePathname();
  const menus = className === "header-nav";
  const links = menus ? headerLinks : footerLinks;

  return (
    <nav className={className} aria-label={label}>
      {links.map((link) => {
        const current =
          pathname === link.href ||
          pathname.startsWith(`${link.href}/`) ||
          (link.href === "/practice" && pathname === "/workflow");
        const top = (
          <Link href={link.href} aria-current={current ? "page" : undefined}>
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
                <Link key={item.href} href={item.href}>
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
