import { LogoMark } from "./logo";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-bar">
        <div className="lockup">
          <LogoMark id="brand-mark" className="brand-mark" />
        </div>
        <p className="header-title">Nodewise</p>
      </div>
    </header>
  );
}
