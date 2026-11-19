import { stages } from "@/data/content";

export function Quality() {
  return (
    <section className="band band-quality" aria-labelledby="quality-heading">
      <div className="shell band-copy">
        <div className="band-intro">
          <h2 id="quality-heading">Quality of work</h2>
          <p className="lead">
            A one-time hardware program has to survive a manufacturer, a test bench, and a
            second build. Each stage closes with a record.
          </p>
        </div>
        <ol className="stages">
          {stages.map((stage) => (
            <li className="stage" key={stage.sheet}>
              <span className="num">{stage.sheet}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.settled}</p>
              </div>
              <p className="record">{stage.record}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
