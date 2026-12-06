import Link from "next/link";
import { stages, studioLead } from "@/data/content";

export function Studio() {
  return (
    <>
      <section className="work" aria-labelledby="work-heading">
        <div className="shell work-grid">
          <div>
            <h2 id="work-heading">A hardware studio.</h2>
            <p className="work-lead">{studioLead}</p>
          </div>
          <ol className="steps">
            {stages.map((stage) => (
              <li key={stage.sheet}>
                <h3>
                  <span className="step-num">{stage.sheet}</span>
                  {stage.title}
                </h3>
                <p>{stage.record}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="case" aria-label="First engagement">
        <Link href="/projects" className="case-link">
          <span className="case-title">ESP32 firmware</span>
          <span className="case-client">Surya, Exotic Innovations and Exotic Magic</span>
        </Link>
      </section>
    </>
  );
}
