import Link from "next/link";
import { testimonials } from "@/data/content";

export function Voices() {
  return (
    <section className="voices" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="voices-heading">
        Testimonials
      </h2>
      {testimonials.map((item) => (
        <article className="voice" key={item.name}>
          <img
            className="voice-portrait"
            src={item.portrait}
            alt={item.portraitAlt}
            width={88}
            height={88}
          />
          <blockquote>
            <p>“{item.quote}”</p>
            <footer>
              <cite>{item.name}</cite>
              <span>{item.role}</span>
            </footer>
          </blockquote>
        </article>
      ))}
      <Link className="text-link voices-next" href="/workflow">
        Read the engineering workflow
      </Link>
    </section>
  );
}
