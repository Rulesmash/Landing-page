import Link from "next/link";
import { LogoMark } from "./logo";
import { MeterWord } from "./segment-pair";
import { SiteDock } from "./site-dock";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <>
      <header className="site-header">
        <div className="header-bar shell">
          <Link href="/" className="lockup">
            <LogoMark id="brand-mark" className="brand-mark" />
            <span className="wordmark">
              <MeterWord>NODEWISE</MeterWord>
            </span>
          </Link>
          <SiteNav className="header-nav" label="Primary" />
        </div>
      </header>
      <SiteDock />
    </>
  );
}
