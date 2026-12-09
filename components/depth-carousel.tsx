"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";

export type DepthCarouselProps<T> = {
  items: T[];
  renderItem: (item: T, index: number, isActive: boolean) => React.ReactNode;
  tiltAngle?: number;
  tiltDirection?: "left" | "right";
  perspective?: number;
  visibleCards?: number;
  blur?: number;
  falloff?: number;
  autoplay?: boolean;
  autoplayInterval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function DepthCarousel<T>({
  items,
  renderItem,
  tiltAngle = 16,
  tiltDirection = "right",
  perspective = 1400,
  visibleCards = 4,
  blur = 2,
  falloff = 0.14,
  autoplay = true,
  autoplayInterval = 5200,
  showControls = true,
  showIndicators = true,
  className = "",
  ariaLabel = "Testimonials carousel",
}: DepthCarouselProps<T>) {
  const count = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerStartX = useRef<number | null>(null);
  const hasMounted = useRef(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count <= 1) return;
      setActiveIndex(((nextIndex % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!autoplay || paused || count <= 1 || reducedMotion.current) return;
    const id = window.setInterval(() => {
      setActiveIndex((curr) => (curr + 1) % count);
    }, autoplayInterval);
    return () => window.clearInterval(id);
  }, [autoplay, autoplayInterval, count, paused]);

  useEffect(() => {
    if (count === 0) return;
    const dir = tiltDirection === "right" ? 1 : -1;
    const isInitial = !hasMounted.current;
    hasMounted.current = true;
    const duration = isInitial || reducedMotion.current ? 0 : 0.65;

    cardRefs.current.forEach((el, index) => {
      if (!el) return;
      const offset = (index - activeIndex + count) % count;
      const isVisible = offset < visibleCards;

      const xShift = offset === 0 ? 0 : dir * (48 + (offset - 1) * 34);
      const yShift = offset === 0 ? 0 : offset * 4;
      const zShift = -offset * 90;
      const rotateY = offset === 0 ? 0 : -dir * Math.min(tiltAngle, 8 + offset * 6);
      const scale = Math.max(0.76, 1 - offset * 0.08);
      const blurPx =
        offset === 0 ? 0 : Math.min(blur, offset * (blur / Math.max(1, visibleCards - 1)));
      const brightness = Math.max(0.65, 1 - offset * falloff);
      const opacity = isVisible ? Math.max(0.45, 1 - offset * 0.22) : 0;

      // Apply zIndex and pointerEvents immediately so cards never clip mid-tween
      el.style.zIndex = String(count - offset);
      el.style.pointerEvents = isVisible ? "auto" : "none";

      gsap.to(el, {
        x: xShift,
        y: yShift,
        z: zShift,
        rotateY,
        scale,
        opacity,
        filter: `blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)})`,
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }, [activeIndex, blur, count, falloff, tiltAngle, tiltDirection, visibleCards]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <div
      className={`depth-carousel ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div
        className="depth-carousel-stage"
        style={{ perspective: `${perspective}px` }}
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`depth-carousel-card${isActive ? " is-active" : ""}`}
              aria-hidden={!isActive}
              onClick={() => {
                if (!isActive) goTo(index);
              }}
            >
              {renderItem(item, index, isActive)}
            </div>
          );
        })}
      </div>

      {(showControls || showIndicators) && count > 1 && (
        <div className="depth-carousel-bar">
          {showControls && (
            <button
              type="button"
              className="depth-carousel-btn"
              onClick={prev}
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path
                  d="M12.5 4.5 7 10l5.5 5.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {showIndicators && (
            <div className="depth-carousel-dots" role="tablist" aria-label="Choose testimonial">
              {items.map((_, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Testimonial ${index + 1}`}
                    className={`depth-carousel-dot${isActive ? " is-active" : ""}`}
                    onClick={() => goTo(index)}
                  />
                );
              })}
            </div>
          )}

          {showControls && (
            <button
              type="button"
              className="depth-carousel-btn"
              onClick={next}
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path
                  d="M7.5 4.5 13 10l-5.5 5.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
