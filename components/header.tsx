import Link from "next/link";
import { LogoMark } from "./logo";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-bar shell">
        <Link href="/" className="lockup">
          <LogoMark id="brand-mark" className="brand-mark" />
          <span className="wordmark">Nodewise</span>
        </Link>
        <SiteNav className="header-nav" label="Primary" />
      </div>
    </header>
  );
}
