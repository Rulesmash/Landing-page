"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials as defaultTestimonials, type Testimonial } from "@/data/content";
import { FoldText } from "./fold-text";

const VISIBLE_RADIUS = 2;

function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function Voices({
  items: testimonials = defaultTestimonials,
}: {
  items?: Testimonial[];
}) {
  const count = testimonials.length;
  const [step, setStep] = useState(0);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const shouldFocusActive = useRef(false);
  const activeCardRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!shouldFocusActive.current) return;
    shouldFocusActive.current = false;
    activeCardRef.current?.focus({ preventScroll: true });
  }, [step]);

  if (count === 0) return null;

  const isLoopable = count > 1;
  const slots = isLoopable
    ? Array.from({ length: VISIBLE_RADIUS * 2 + 1 }, (_, i) => step - VISIBLE_RADIUS + i)
    : [0];

  function goToStep(nextStep: number, focusActive = false) {
    if (!isLoopable) return;
    if (focusActive) shouldFocusActive.current = true;
    setStep(nextStep);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!isLoopable) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToStep(step + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToStep(step - 1, true);
    }
  }

  return (
    <section className="voices" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="voices-heading">
        <FoldText>Testimonials</FoldText>
      </h2>
      <div
        className="voices-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          if (!isLoopable || event.pointerType === "mouse") return;
          dragStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          const start = dragStart.current;
          dragStart.current = null;
          if (!start || !isLoopable) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
          goToStep(dx < 0 ? step + 1 : step - 1);
        }}
      >
        {slots.map((slot) => {
          const item = testimonials[wrapIndex(slot, count)];
          const offset = slot - step;
          const isActive = offset === 0;
          const isFar = Math.abs(offset) >= VISIBLE_RADIUS;
          const cls = [
            "voice",
            "voice-card",
            isActive ? "is-active" : "is-side",
            isFar ? "is-far" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={slot}
              ref={isActive ? activeCardRef : undefined}
              type="button"
              className={cls}
              style={{ ["--card-offset" as string]: offset }}
              aria-pressed={isActive}
              aria-hidden={isFar || undefined}
              aria-label={`${item.name}, ${item.role}`}
              tabIndex={isFar ? -1 : 0}
              onClick={() => goToStep(slot)}
            >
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
            </button>
          );
        })}
      </div>
    </section>
  );
}
