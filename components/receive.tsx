import { deliverables } from "@/data/content";

export function Receive() {
  return (
    <section className="band band-receive" aria-labelledby="receive-heading">
      <div className="shell band-copy">
        <div className="band-intro">
          <h2 id="receive-heading">What clients receive</h2>
          <p className="lead">
            The engagement leaves files and notes a manufacturer can use.
          </p>
        </div>
        <ul className="deliverables">
          {deliverables.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
