import Link from "next/link";
import { stages, studioLead, testimonials } from "@/data/content";
import { SegmentPair } from "./segment-pair";

export function Studio() {
  const lead = stages[0];
  const rest = stages.slice(1);

  return (
    <>
      <section className="totem" aria-labelledby="work-heading">
        <div className="shell totem-grid">
          <div className="meter-face">
            <SegmentPair value={lead.sheet} size="hero" lit />
            <h1 id="work-heading" className="meter-stage">
              {lead.title}
            </h1>
            <p className="work-lead">{studioLead}</p>
          </div>
          <ol className="meter-stack">
            {rest.map((stage, index) => (
              <li key={stage.sheet}>
                <SegmentPair value={stage.sheet} size="row" lit={index === 0} />
                <h2>{stage.title}</h2>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="voices" aria-label="Client">
        <div className="shell">
          {testimonials.map((item) => (
            <Link key={item.name} href={item.href} className="voice" aria-label={`${item.name}, ${item.role}`}>
              <span className="voice-side">
                <img
                  className="voice-portrait"
                  src={item.portrait}
                  alt=""
                  width={96}
                  height={96}
                />
              </span>
              <blockquote>
                <p>“{item.quote}”</p>
                <footer>
                  <cite>{item.name}</cite>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
