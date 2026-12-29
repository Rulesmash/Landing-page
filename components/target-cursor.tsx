"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export type TargetCursorProps = {
  targetSelector?: string;
  hoverDuration?: number;
};

const DEFAULT_SELECTOR =
  ".cursor-target, a, button, [role='button'], input[type='submit'], summary";

const CORNER_SIZE = 12;
const TARGET_PAD = 5;

function parseRadius(raw: string, halfMinDim: number): number {
  const n = parseFloat(raw);
  if (!Number.isFinite(n) || n <= 0) return 0;
  const effective = Math.min(n, halfMinDim);
  return Math.min(CORNER_SIZE, Math.round(effective + (effective > 2 ? 2 : 0)));
}

export function TargetCursor({
  targetSelector = DEFAULT_SELECTOR,
  hoverDuration = 0.16,
}: TargetCursorProps) {
  const pathname = usePathname();
  const isSoftware = pathname === "/software" || pathname.startsWith("/software/");
  const boxRef = useRef<HTMLDivElement>(null);
  const activeTargetRef = useRef<HTMLElement | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const blendState = useRef({ t: 0 });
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
    const box = boxRef.current;
    if (!box) return;

    const corners = Array.from(
      box.querySelectorAll<HTMLDivElement>(".target-cursor-corner"),
    );

    let cachedTarget: HTMLElement | null = null;
    let cachedRadii: [number, number, number, number] = [0, 0, 0, 0];
    let lastKey = "";

    blendState.current.t = 0;
    gsap.set(box, { opacity: 0 });

    const renderFrame = () => {
      const t = blendState.current.t;
      const target = activeTargetRef.current;

      if (!target || !document.contains(target) || t <= 0.001) {
        if (lastKey !== "hidden") {
          lastKey = "hidden";
          box.style.opacity = "0";
        }
        return;
      }

      const rect = target.getBoundingClientRect();
      const left = rect.left - TARGET_PAD;
      const top = rect.top - TARGET_PAD;
      const right = rect.right + TARGET_PAD - CORNER_SIZE;
      const bottom = rect.bottom + TARGET_PAD - CORNER_SIZE;

      const insetShift = (1 - t) * 8;
      const coords = [
        { x: left - insetShift, y: top - insetShift },
        { x: right + insetShift, y: top - insetShift },
        { x: right + insetShift, y: bottom + insetShift },
        { x: left - insetShift, y: bottom + insetShift },
      ];

      if (isSoftware) {
        if (cachedTarget !== target) {
          cachedTarget = target;
          const cs = getComputedStyle(target);
          const halfMin = Math.min(rect.width, rect.height) / 2;
          cachedRadii = [
            parseRadius(cs.borderTopLeftRadius, halfMin),
            parseRadius(cs.borderTopRightRadius, halfMin),
            parseRadius(cs.borderBottomRightRadius, halfMin),
            parseRadius(cs.borderBottomLeftRadius, halfMin),
          ];
        }
        const key = `${t.toFixed(3)}|${left.toFixed(1)}|${top.toFixed(1)}|${right.toFixed(1)}|${bottom.toFixed(1)}`;
        if (key === lastKey) return;
        lastKey = key;

        box.style.opacity = String(t);
        if (corners[0]) {
          corners[0].style.transform = `translate3d(${coords[0].x}px, ${coords[0].y}px, 0)`;
          corners[0].style.borderTopLeftRadius = `${cachedRadii[0]}px`;
        }
        if (corners[1]) {
          corners[1].style.transform = `translate3d(${coords[1].x}px, ${coords[1].y}px, 0)`;
          corners[1].style.borderTopRightRadius = `${cachedRadii[1]}px`;
        }
        if (corners[2]) {
          corners[2].style.transform = `translate3d(${coords[2].x}px, ${coords[2].y}px, 0)`;
          corners[2].style.borderBottomRightRadius = `${cachedRadii[2]}px`;
        }
        if (corners[3]) {
          corners[3].style.transform = `translate3d(${coords[3].x}px, ${coords[3].y}px, 0)`;
          corners[3].style.borderBottomLeftRadius = `${cachedRadii[3]}px`;
        }
        return;
      }

      const cs = getComputedStyle(target);
      const halfMin = Math.min(rect.width, rect.height) / 2;
      const radii = [
        { borderTopLeftRadius: parseRadius(cs.borderTopLeftRadius, halfMin) },
        { borderTopRightRadius: parseRadius(cs.borderTopRightRadius, halfMin) },
        { borderBottomRightRadius: parseRadius(cs.borderBottomRightRadius, halfMin) },
        { borderBottomLeftRadius: parseRadius(cs.borderBottomLeftRadius, halfMin) },
      ];

      gsap.set(box, { opacity: t });
      corners.forEach((corner, i) => {
        gsap.set(corner, { x: coords[i].x, y: coords[i].y, ...radii[i] });
      });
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

    const hideOnTouch = () => {
      lastTouchRef.current = performance.now();
      activeTargetRef.current = null;
      blendState.current.t = 0;
      renderFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        hideOnTouch();
        return;
      }
      if (performance.now() - lastTouchRef.current < 800) return;

      mousePos.current = { x: e.clientX, y: e.clientY };
      const el = (e.target as HTMLElement | null)?.closest?.(targetSelector) as HTMLElement | null;

      if (el) {
        if (activeTargetRef.current !== el) {
          enterTarget(el);
        }
      } else if (activeTargetRef.current) {
        leaveTarget();
      }
      renderFrame();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") hideOnTouch();
    };

    const onDocumentLeave = () => {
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
    window.addEventListener("touchstart", hideOnTouch, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onDocumentLeave);

    return () => {
      gsap.ticker.remove(renderFrame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchstart", hideOnTouch);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onDocumentLeave);
    };
  }, [enabled, hoverDuration, isSoftware, targetSelector]);

  if (!enabled) return null;

  return (
    <div ref={boxRef} className="target-cursor-wrapper" aria-hidden="true">
      <div className="target-cursor-corner corner-tl" />
      <div className="target-cursor-corner corner-tr" />
      <div className="target-cursor-corner corner-br" />
      <div className="target-cursor-corner corner-bl" />
    </div>
  );
}
