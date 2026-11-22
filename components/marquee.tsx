import { tools } from "@/data/content";

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {tools.map((tool) => (
        <li className={tool.fit} key={`${tool.name}-${hidden ? "b" : "a"}`}>
          <img src={tool.src} alt={hidden ? "" : tool.name} decoding="async" loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

const COPIES = 6;

export function Marquee() {
  return (
    <section className="marquee" aria-labelledby="tools-heading">
      <h2 id="tools-heading" className="visually-hidden">
        Tools used
      </h2>
      <ul className="visually-hidden">
        {tools.map((tool) => (
          <li key={tool.name}>{tool.name}</li>
        ))}
      </ul>
      <div className="marquee-window" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: COPIES }, (_, copy) => (
            <Group key={copy} hidden={copy > 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
