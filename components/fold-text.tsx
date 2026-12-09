"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type FoldTextProps = {
  children: string;
  trigger?: "mount" | "scroll";
  split?: "words" | "chars";
  duration?: number;
  stagger?: number;
  perspective?: number;
  className?: string;
};

export function FoldText({
  children,
  trigger = "scroll",
  split = "words",
  duration = 0.65,
  stagger = 0.045,
  perspective = 700,
  className = "",
}: FoldTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const parts = split === "chars" ? Array.from(children) : children.split(" ");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>(".fold-text-panel"));
    if (panels.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(panels, { rotateX: 0, opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(panels, {
        rotateX: -88,
        opacity: 0,
        transformOrigin: "50% 0%",
      });

      const animConfig: gsap.TweenVars = {
        rotateX: 0,
        opacity: 1,
        duration,
        stagger,
        ease: "power3.out",
      };

      if (trigger === "scroll") {
        animConfig.scrollTrigger = {
          trigger: root,
          start: "top 88%",
          once: true,
        };
      }

      gsap.to(panels, animConfig);
    }, root);

    return () => ctx.revert();
  }, [children, duration, stagger, trigger]);

  return (
    <span
      ref={rootRef}
      className={`fold-text ${className}`.trim()}
      style={{ perspective: `${perspective}px` }}
      aria-label={children}
    >
      {parts.map((part, index) => (
        <span key={`${part}-${index}`} className="fold-text-word" aria-hidden="true">
          <span className="fold-text-panel">{part}</span>
          {split === "words" && index < parts.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
