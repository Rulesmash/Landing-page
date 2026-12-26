"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "./logo";
import { MeterWord } from "./segment-pair";
import { SiteMenu } from "./site-menu";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  const pathname = usePathname();
  const isSoftware = pathname === "/software" || pathname.startsWith("/software/");
  const homeHref = isSoftware ? "/software" : "/";

  return (
    <header className="site-header">
      <div className="header-bar shell">
        <Link
          href={homeHref}
          className="lockup"
          data-cursor-label={isSoftware ? "Software home" : "Home"}
        >
          <LogoMark id="brand-mark" className="brand-mark" />
          <span id="brand-wordmark" className="wordmark">
            <MeterWord>NODEWISE</MeterWord>
          </span>
        </Link>
        <SiteNav className="header-nav" label="Primary" />
        <SiteMenu />
      </div>
    </header>
  );
}
