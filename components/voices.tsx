import Link from "next/link";
import { testimonials } from "@/data/content";

export function Voices() {
  return (
    <section className="voices" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="voices-heading">
        Testimonials
      </h2>
      <div className="voices-grid">
        {testimonials.map((item) => (
          <article className="voice" key={item.name}>
            {item.portrait ? (
              <img
                className="voice-portrait"
                src={item.portrait}
                alt={item.portraitAlt}
                width={88}
                height={88}
              />
            ) : (
              <span className="voice-monogram" aria-hidden="true">
                {item.initials}
              </span>
            )}
            <blockquote>
              <p>“{item.quote}”</p>
              <footer>
                <cite>{item.name}</cite>
                <span>{item.role}</span>
              </footer>
            </blockquote>
          </article>
        ))}
      </div>
      <div className="voices-actions">
        <Link className="text-link text-link-primary" href="/contact">
          Discuss your hardware
        </Link>
        <Link className="text-link" href="/workflow">
          Read the engineering workflow
        </Link>
      </div>
    </section>
  );
}
