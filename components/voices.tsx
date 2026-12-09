"use client";

import { testimonials } from "@/data/content";
import { DepthCarousel } from "./depth-carousel";
import { FoldText } from "./fold-text";

export function Voices() {
  return (
    <section className="voices" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="voices-heading">
        <FoldText>Testimonials</FoldText>
      </h2>
      <DepthCarousel
        items={testimonials}
        tiltAngle={22}
        tiltDirection="right"
        perspective={1400}
        visibleCards={4}
        blur={2}
        falloff={0.14}
        autoplay
        autoplayInterval={5500}
        showControls
        showIndicators
        ariaLabel="Client testimonials"
        renderItem={(item) => (
          <article className="voice">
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
        )}
      />
    </section>
  );
}
