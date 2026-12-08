import { tools } from "@/data/content";
import LogoLoop from "./LogoLoop";

export function Marquee() {
  return (
    <section className="marquee" aria-labelledby="tools-heading">
      <h2 id="tools-heading" className="visually-hidden">
        Tools used
      </h2>
      <LogoLoop
        logos={tools.map((tool) => ({
          title: tool.name,
          ariaLabel: tool.name,
          node: (
            <span className="tool-logo">
              <img className="tool-logo-white" src={`/tools/white/${tool.src.split("/").pop()}`} alt="" />
              <img className="tool-logo-color" src={tool.src} alt={tool.name} />
            </span>
          ),
        }))}
        speed={100}
        hoverSpeed={0}
        logoHeight={40}
        gap={40}
        fadeOut
        scaleOnHover
        ariaLabel="Tools used"
      />
    </section>
  );
}
