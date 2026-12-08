import Link from "next/link";
import { testimonials } from "@/data/content";

export function Voices() {
  return (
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
        <Link className="text-link voices-next" href="/workflow">
          Read the engineering workflow
        </Link>
      </div>
    </section>
  );
}
