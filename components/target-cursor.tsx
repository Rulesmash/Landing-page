"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export type TargetCursorProps = {
  targetSelector?: string;
  hideDefaultCursor?: boolean;
  hoverDuration?: number;
};

const DEFAULT_SELECTOR =
  ".cursor-target, a, button, [role='button'], input[type='submit'], summary";

const CORNER_SIZE = 12;
const TARGET_PAD = 5;
const SPIN_DEG_PER_SEC = 150;

const REST_OFFSETS = [
  { x: -18, y: -18 },
  { x: 18 - CORNER_SIZE, y: -18 },
  { x: 18 - CORNER_SIZE, y: 18 - CORNER_SIZE },
  { x: -18, y: 18 - CORNER_SIZE },
];

function parseRadius(raw: string, halfMinDim: number): number {
  const n = parseFloat(raw);
  if (!Number.isFinite(n) || n <= 0) return 0;
  const effective = Math.min(n, halfMinDim);
  return Math.min(CORNER_SIZE, Math.round(effective + (effective > 2 ? 2 : 0)));
}

export function TargetCursor({
  targetSelector = DEFAULT_SELECTOR,
  hideDefaultCursor = true,
  hoverDuration = 0.18,
}: TargetCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const activeTargetRef = useRef<HTMLElement | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(false);
  const blendState = useRef({ t: 0 });
  const spinAngleRef = useRef(45);
  const lastTouchRef = useRef(0);

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const desktopHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktopHover || reduceMotion) {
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

    mousePos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    blendState.current.t = 0;

    gsap.set(cursor, {
      x: mousePos.current.x,
      y: mousePos.current.y,
      rotation: spinAngleRef.current,
      opacity: 0,
    });
    corners.forEach((corner, i) => {
      gsap.set(corner, {
        x: REST_OFFSETS[i].x,
        y: REST_OFFSETS[i].y,
        borderRadius: 0,
      });
    });

    const renderFrame = (_time?: number, deltaTime?: number) => {
      const { x: mx, y: my } = mousePos.current;
      const t = blendState.current.t;
      const target = activeTargetRef.current;

      if (t < 0.999 && typeof deltaTime === "number") {
        spinAngleRef.current = (spinAngleRef.current + (deltaTime / 1000) * SPIN_DEG_PER_SEC) % 360;
      }

      const normAngle = ((spinAngleRef.current % 360) + 360) % 360;
      const shortest = normAngle > 180 ? normAngle - 360 : normAngle;

      gsap.set(cursor, {
        x: mx,
        y: my,
        rotation: shortest * (1 - t),
        opacity: visibleRef.current ? 1 : 0,
      });

      if (target && document.contains(target) && t > 0.001) {
        const rect = target.getBoundingClientRect();
        const left = rect.left - TARGET_PAD - mx;
        const top = rect.top - TARGET_PAD - my;
        const right = rect.right + TARGET_PAD - CORNER_SIZE - mx;
        const bottom = rect.bottom + TARGET_PAD - CORNER_SIZE - my;

        const targetCoords = [
          { x: left, y: top },
          { x: right, y: top },
          { x: right, y: bottom },
          { x: left, y: bottom },
        ];

        const cs = getComputedStyle(target);
        const halfMin = Math.min(rect.width, rect.height) / 2;
        const rTL = parseRadius(cs.borderTopLeftRadius, halfMin) * t;
        const rTR = parseRadius(cs.borderTopRightRadius, halfMin) * t;
        const rBR = parseRadius(cs.borderBottomRightRadius, halfMin) * t;
        const rBL = parseRadius(cs.borderBottomLeftRadius, halfMin) * t;

        const radii = [
          { borderTopLeftRadius: rTL },
          { borderTopRightRadius: rTR },
          { borderBottomRightRadius: rBR },
          { borderBottomLeftRadius: rBL },
        ];

        corners.forEach((corner, i) => {
          const rx = REST_OFFSETS[i].x + (targetCoords[i].x - REST_OFFSETS[i].x) * t;
          const ry = REST_OFFSETS[i].y + (targetCoords[i].y - REST_OFFSETS[i].y) * t;
          gsap.set(corner, { x: rx, y: ry, ...radii[i] });
        });
      } else {
        corners.forEach((corner, i) => {
          gsap.set(corner, {
            x: REST_OFFSETS[i].x,
            y: REST_OFFSETS[i].y,
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            borderBottomLeftRadius: 0,
          });
        });
      }
    };

    gsap.ticker.add(renderFrame);

    const enterTarget = (el: HTMLElement) => {
      activeTargetRef.current = el;
      gsap.to(blendState.current, {
        t: 1,
        duration: hoverDuration,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const leaveTarget = () => {
      gsap.to(blendState.current, {
        t: 0,
        duration: hoverDuration,
        ease: "power3.out",
        overwrite: true,
        onComplete: () => {
          if (blendState.current.t === 0) {
            activeTargetRef.current = null;
          }
        },
      });
    };

    const handleMove = (mx: number, my: number, targetNode: EventTarget | null) => {
      mousePos.current = { x: mx, y: my };
      visibleRef.current = true;

      const el = (targetNode as HTMLElement | null)?.closest?.(targetSelector) as HTMLElement | null;

      if (el) {
        if (activeTargetRef.current !== el) {
          enterTarget(el);
        }
      } else if (activeTargetRef.current) {
        leaveTarget();
      }
      renderFrame();
    };

    const hideOnTouch = () => {
      lastTouchRef.current = performance.now();
      visibleRef.current = false;
      activeTargetRef.current = null;
      blendState.current.t = 0;
      rootEl.classList.remove("has-target-cursor");
      renderFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        hideOnTouch();
        return;
      }
      if (performance.now() - lastTouchRef.current < 800) return;
      if (hideDefaultCursor) rootEl.classList.add("has-target-cursor");
      handleMove(e.clientX, e.clientY, e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        hideOnTouch();
        return;
      }
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 0.6, duration: 0.1 });
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 1, duration: 0.16 });
    };

    const onDocumentLeave = () => {
      visibleRef.current = false;
      if (activeTargetRef.current) leaveTarget();
    };

    const onScroll = () => {
      const target = activeTargetRef.current;
      if (!target) return;
      if (!document.contains(target)) {
        activeTargetRef.current = null;
        blendState.current.t = 0;
        return;
      }
      const rect = target.getBoundingClientRect();
      const { x: mx, y: my } = mousePos.current;
      if (mx < rect.left || mx > rect.right || my < rect.top || my > rect.bottom) {
        leaveTarget();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("touchstart", hideOnTouch, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onDocumentLeave);

    return () => {
      gsap.ticker.remove(renderFrame);
      rootEl.classList.remove("has-target-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("touchstart", hideOnTouch);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onDocumentLeave);
    };
  }, [enabled, hideDefaultCursor, hoverDuration, targetSelector]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="target-cursor-wrapper" aria-hidden="true">
      <div ref={dotRef} className="target-cursor-dot" />
      <div className="target-cursor-corner corner-tl" />
      <div className="target-cursor-corner corner-tr" />
      <div className="target-cursor-corner corner-br" />
      <div className="target-cursor-corner corner-bl" />
    </div>
  );
}
