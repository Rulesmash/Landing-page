import { tools as defaultTools, type ToolItem } from "@/data/content";
import LogoLoop from "./LogoLoop";

export function Marquee({
  items = defaultTools,
  heading = "Tools used",
}: {
  items?: ToolItem[];
  heading?: string;
}) {
  return (
    <section className="marquee" aria-labelledby="tools-heading">
      <h2 id="tools-heading" className="visually-hidden">
        {heading}
      </h2>
      <LogoLoop
        logos={items.map((tool) => ({
          title: tool.name,
          ariaLabel: tool.name,
          node: (
            <span className="tool-logo">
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
        ariaLabel={heading}
      />
    </section>
  );
}
