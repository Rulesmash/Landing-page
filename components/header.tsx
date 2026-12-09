import Link from "next/link";
import { LogoMark } from "./logo";
import { MeterWord } from "./segment-pair";
import { SiteMenu } from "./site-menu";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-bar shell">
        <Link href="/" className="lockup" data-cursor-label="Home">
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
