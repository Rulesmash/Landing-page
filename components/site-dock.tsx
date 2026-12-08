"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dockLinks } from "./site-nav";

export function SiteDock() {
  const pathname = usePathname();

  return (
    <nav className="site-dock" aria-label="Primary">
      {dockLinks.map((link) => {
        const current =
          pathname === link.href ||
          pathname.startsWith(`${link.href}/`) ||
          (link.href === "/practice" && pathname === "/workflow");
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
