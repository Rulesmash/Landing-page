import Link from "next/link";
import { stages, studioLead, testimonials } from "@/data/content";
import { StageIcon } from "./stage-icon";

export function Studio() {
  return (
    <>
      <section className="work" aria-labelledby="work-heading">
        <div className="shell work-grid">
          <div>
            <h1 id="work-heading">A hardware studio.</h1>
            <p className="work-lead">{studioLead}</p>
            <Link className="text-link" href="/blog/engineering-workflow">
              Read the engineering workflow
            </Link>
          </div>
          <ol className="steps">
            {stages.map((stage) => (
              <li key={stage.sheet}>
                <span className="step-icon">
                  <StageIcon sheet={stage.sheet} title={stage.title} />
                </span>
                <div>
                  <h2>
                    <span className="step-num">{stage.sheet}</span>
                    {stage.title}
                  </h2>
                  <p>{stage.record}</p>
                </div>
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
