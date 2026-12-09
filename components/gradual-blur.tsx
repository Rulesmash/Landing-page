"use client";

import { useEffect, useMemo, useState } from "react";

export type GradualBlurPosition = "top" | "bottom" | "left" | "right";
export type GradualBlurCurve = "linear" | "bezier" | "ease-in" | "ease-out";

export type GradualBlurProps = {
  position?: GradualBlurPosition;
  strength?: number;
  height?: string;
  width?: string;
  divCount?: number;
  exponential?: boolean;
  zIndex?: number;
  opacity?: number;
  curve?: GradualBlurCurve;
  target?: "parent" | "page";
  hoverToClear?: boolean;
  hideAtBottom?: boolean;
  className?: string;
};

function applyCurve(t: number, curve: GradualBlurCurve) {
  if (curve === "linear") return t;
  if (curve === "ease-in") return t * t;
  if (curve === "ease-out") return 1 - Math.pow(1 - t, 2);
  return t * t * (3 - 2 * t);
}

const DIRECTION_MAP: Record<GradualBlurPosition, string> = {
  top: "to top",
  bottom: "to bottom",
  left: "to left",
  right: "to right",
};

export function GradualBlur({
  position = "bottom",
  strength = 2,
  height = "5.5rem",
  width,
  divCount = 6,
  exponential = true,
  zIndex = 40,
  opacity = 1,
  curve = "bezier",
  target = "parent",
  hoverToClear = false,
  hideAtBottom = false,
  className = "",
}: GradualBlurProps) {
  const [hovered, setHovered] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    if (!hideAtBottom || target !== "page") return;
    const onScroll = () => {
      const remaining =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setAtBottom(remaining < 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hideAtBottom, target]);

  const layers = useMemo(() => {
    const dir = DIRECTION_MAP[position];
    const items = [];
    for (let i = 1; i <= divCount; i++) {
      const progress = applyCurve(i / divCount, curve);
      const blurValue = exponential
        ? Math.pow(2, progress * 4) * 0.0625 * strength
        : 0.0625 * (progress * divCount + 1) * strength;

      const p1 = Math.round((100 / divCount) * (i - 1) * 10) / 10;
      const p2 = Math.round((100 / divCount) * i * 10) / 10;
      const p3 = Math.round((100 / divCount) * (i + 1) * 10) / 10;
      const p4 = Math.round((100 / divCount) * (i + 2) * 10) / 10;

      let gradient = `transparent ${p1}%, black ${p2}%`;
      if (p3 <= 100) gradient += `, black ${p3}%`;
      if (p4 <= 100) gradient += `, transparent ${p4}%`;

      const mask = `linear-gradient(${dir}, ${gradient})`;
      items.push({
        key: i,
        blur: blurValue.toFixed(2),
        mask,
      });
    }
    return items;
  }, [curve, divCount, exponential, position, strength]);

  const isVertical = position === "top" || position === "bottom";
  const effectiveOpacity = (hoverToClear && hovered) || atBottom ? 0 : opacity;

  return (
    <div
      className={`gradual-blur ${target === "page" ? "gradual-blur-page" : "gradual-blur-parent"} ${className}`.trim()}
      aria-hidden="true"
      onMouseEnter={hoverToClear ? () => setHovered(true) : undefined}
      onMouseLeave={hoverToClear ? () => setHovered(false) : undefined}
      style={{
        zIndex,
        opacity: effectiveOpacity,
        height: isVertical ? height : "100%",
        width: isVertical ? width ?? "100%" : width ?? height,
        top: position === "top" ? 0 : undefined,
        bottom: position === "bottom" ? 0 : undefined,
        left: position === "left" || isVertical ? 0 : undefined,
        right: position === "right" ? 0 : undefined,
      }}
    >
      <div className="gradual-blur-inner">
        {layers.map((layer) => (
          <div
            key={layer.key}
            className="gradual-blur-layer"
            style={{
              maskImage: layer.mask,
              WebkitMaskImage: layer.mask,
              backdropFilter: `blur(${layer.blur}px)`,
              WebkitBackdropFilter: `blur(${layer.blur}px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
