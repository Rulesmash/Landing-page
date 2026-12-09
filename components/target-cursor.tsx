"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export type TargetCursorProps = {
  targetSelector?: string;
  hideDefaultCursor?: boolean;
  hoverDuration?: number;
  parallaxOn?: boolean;
};

const DEFAULT_SELECTOR =
  ".cursor-target, a, button, [role='button'], input[type='submit'], summary";

const CORNER_SIZE = 12;
const TARGET_PAD = 5;

function resolveTargetLabel(el: HTMLElement): string {
  const explicit = el.getAttribute("data-cursor-label");
  if (explicit && explicit.trim()) return explicit.trim();

  const aria = el.getAttribute("aria-label");
  if (aria && aria.trim()) return aria.trim();

  const title = el.getAttribute("title");
  if (title && title.trim()) return title.trim();

  const rawText = (el.innerText || el.textContent || "")
    .replace(/[→←✕×]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (rawText) {
    return rawText.length > 34 ? `${rawText.slice(0, 32).trim()}…` : rawText;
  }

  return el.tagName === "A" ? "Open link" : "Action";
}

export function TargetCursor({
  targetSelector = DEFAULT_SELECTOR,
  hideDefaultCursor = true,
  hoverDuration = 0.2,
  parallaxOn = true,
}: TargetCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const activeTargetRef = useRef<HTMLElement | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const isHoveredRef = useRef(false);

  const [enabled, setEnabled] = useState(false);
  const [labelText, setLabelText] = useState("");

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    const rootEl = document.documentElement;
    if (hideDefaultCursor) {
      rootEl.classList.add("has-target-cursor");
    }

    const corners = Array.from(
      cursor.querySelectorAll<HTMLDivElement>(".target-cursor-corner"),
    );

    const restOffsets = [
      { x: -18, y: -18 },
      { x: 18 - CORNER_SIZE, y: -18 },
      { x: 18 - CORNER_SIZE, y: 18 - CORNER_SIZE },
      { x: -18, y: 18 - CORNER_SIZE },
    ];

    mousePos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    gsap.set(cursor, {
      x: mousePos.current.x,
      y: mousePos.current.y,
      rotation: 0,
      opacity: 0,
    });
    corners.forEach((corner, i) => {
      gsap.set(corner, { x: restOffsets[i].x, y: restOffsets[i].y });
    });

    const snapCornersToTarget = (rect: DOMRect, mx: number, my: number, animate: boolean) => {
      let px = 0;
      let py = 0;
      if (parallaxOn) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        px = (mx - cx) * 0.03;
        py = (my - cy) * 0.03;
      }

      const left = rect.left - TARGET_PAD - mx + px;
      const top = rect.top - TARGET_PAD - my + py;
      const right = rect.right + TARGET_PAD - CORNER_SIZE - mx + px;
      const bottom = rect.bottom + TARGET_PAD - CORNER_SIZE - my + py;

      const targets = [
        { x: left, y: top },
        { x: right, y: top },
        { x: right, y: bottom },
        { x: left, y: bottom },
      ];

      corners.forEach((corner, i) => {
        if (animate) {
          gsap.to(corner, {
            x: targets[i].x,
            y: targets[i].y,
            duration: hoverDuration,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          gsap.set(corner, { x: targets[i].x, y: targets[i].y });
        }
      });

      if (crosshairRef.current) {
        gsap.to(crosshairRef.current, {
          opacity: 0,
          scale: 0.6,
          duration: 0.14,
          overwrite: "auto",
        });
      }

      if (labelRef.current) {
        const labelX = rect.left + rect.width / 2 - mx + px;
        const labelY = rect.top > 48 ? top - 8 : bottom + CORNER_SIZE + 26;
        gsap.to(labelRef.current, {
          x: labelX,
          y: labelY,
          opacity: 1,
          scale: 1,
          duration: hoverDuration,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const resetToCrosshair = () => {
      isHoveredRef.current = false;
      activeTargetRef.current = null;

      corners.forEach((corner, i) => {
        gsap.to(corner, {
          x: restOffsets[i].x,
          y: restOffsets[i].y,
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
      });

      if (crosshairRef.current) {
        gsap.to(crosshairRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (labelRef.current) {
        gsap.to(labelRef.current, {
          opacity: 0,
          scale: 0.92,
          duration: 0.14,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const mx = e.clientX;
      const my = e.clientY;
      mousePos.current = { x: mx, y: my };

      gsap.set(cursor, { x: mx, y: my, opacity: 1 });

      const el = (e.target as HTMLElement | null)?.closest?.(targetSelector) as HTMLElement | null;

      if (el) {
        const isNew = activeTargetRef.current !== el;
        if (isNew) {
          activeTargetRef.current = el;
          isHoveredRef.current = true;
          setLabelText(resolveTargetLabel(el));
        }
        const rect = el.getBoundingClientRect();
        snapCornersToTarget(rect, mx, my, isNew);
      } else if (isHoveredRef.current) {
        resetToCrosshair();
      }
    };

    const onPointerDown = () => {
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 0.6, duration: 0.1 });
    };

    const onPointerUp = () => {
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 1, duration: 0.16 });
    };

    const onDocumentLeave = () => {
      gsap.set(cursor, { opacity: 0 });
      if (isHoveredRef.current) resetToCrosshair();
    };

    const onScroll = () => {
      const target = activeTargetRef.current;
      if (!target) return;
      if (!document.contains(target)) {
        resetToCrosshair();
        return;
      }
      const rect = target.getBoundingClientRect();
      const { x: mx, y: my } = mousePos.current;
      if (mx < rect.left || mx > rect.right || my < rect.top || my > rect.bottom) {
        resetToCrosshair();
      } else {
        snapCornersToTarget(rect, mx, my, false);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onDocumentLeave);

    return () => {
      rootEl.classList.remove("has-target-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onDocumentLeave);
    };
  }, [enabled, hideDefaultCursor, hoverDuration, parallaxOn, targetSelector]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="target-cursor-wrapper" aria-hidden="true">
      <div ref={dotRef} className="target-cursor-dot" />
      <div ref={crosshairRef} className="target-cursor-crosshair">
        <span className="target-cursor-tick tick-top" />
        <span className="target-cursor-tick tick-right" />
        <span className="target-cursor-tick tick-bottom" />
        <span className="target-cursor-tick tick-left" />
      </div>
      <div className="target-cursor-corner corner-tl" />
      <div className="target-cursor-corner corner-tr" />
      <div className="target-cursor-corner corner-br" />
      <div className="target-cursor-corner corner-bl" />
      <div ref={labelRef} className="target-cursor-label">
        {labelText}
      </div>
    </div>
  );
}
