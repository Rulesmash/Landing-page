"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export type CursorGridProps = {
  cellSize?: number;
  cellGap?: number;
  cellRadius?: number;
  spotlight?: number;
  spotlightRadius?: number;
  clickPulse?: boolean;
  edgeFade?: boolean;
  lightMode?: boolean;
  lineColor?: string;
  accentColor?: [number, number, number];
  pulseColor?: [number, number, number];
  className?: string;
};

type Pulse = {
  x: number;
  y: number;
  start: number;
};

export function CursorGrid({
  cellSize = 46,
  cellGap = 3,
  cellRadius = 4,
  spotlight = 0.22,
  spotlightRadius = 210,
  clickPulse = true,
  edgeFade = true,
  lightMode = true,
  lineColor,
  accentColor = [54, 106, 253],
  pulseColor = [107, 86, 252],
  className = "",
}: CursorGridProps) {
  const pathname = usePathname();
  const isSoftware = pathname === "/software" || pathname.startsWith("/software/");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const smooth = { x: -9999, y: -9999 };
    const pulses: Pulse[] = [];

    const baseLine =
      lineColor ?? (lightMode ? "rgba(34, 42, 54, 0.065)" : "rgba(255, 255, 255, 0.08)");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      if (radius <= 0) {
        ctx.rect(x, y, w, h);
        return;
      }
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        if (smooth.x < -5000) {
          smooth.x = pointer.x;
          smooth.y = pointer.y;
        } else {
          smooth.x += (pointer.x - smooth.x) * 0.22;
          smooth.y += (pointer.y - smooth.y) * 0.22;
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        if (now - pulses[i].start > 1100) pulses.splice(i, 1);
      }

      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;
      const inset = cellGap / 2;
      const tileSize = Math.max(4, cellSize - cellGap);

      ctx.lineWidth = 1;

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const x = col * cellSize;
          const y = row * cellSize;
          const cx = x + cellSize / 2;
          const cy = y + cellSize / 2;

          let edgeMask = 1;
          if (edgeFade) {
            const ex = Math.min(cx / 90, (width - cx) / 90, 1);
            const ey = Math.min(cy / 90, (height - cy) / 90, 1);
            edgeMask = Math.max(0.25, Math.min(ex, ey));
          }

          let spotIntensity = 0;
          if (pointer.active && !reducedMotion) {
            const dist = Math.hypot(cx - smooth.x, cy - smooth.y);
            if (dist < spotlightRadius) {
              const t = 1 - dist / spotlightRadius;
              spotIntensity = t * t * spotlight;
            }
          }

          let pulseIntensity = 0;
          if (clickPulse && !reducedMotion) {
            for (const p of pulses) {
              const elapsed = (now - p.start) / 1000;
              const ringRadius = elapsed * 420;
              const dist = Math.hypot(cx - p.x, cy - p.y);
              const band = Math.abs(dist - ringRadius);
              if (band < 75) {
                const fade = Math.max(0, 1 - elapsed / 1.1);
                pulseIntensity = Math.max(pulseIntensity, (1 - band / 75) * fade * 0.28);
              }
            }
          }

          drawRoundedRect(x + inset, y + inset, tileSize, tileSize, cellRadius);

          if (spotIntensity > 0.004 || pulseIntensity > 0.004) {
            const total = Math.min(1, spotIntensity + pulseIntensity) * edgeMask;
            const usePulse = pulseIntensity > spotIntensity;
            const [r, g, b] = usePulse ? pulseColor : accentColor;
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(total * 0.55).toFixed(3)})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.42, 0.08 + total * 1.1).toFixed(3)})`;
            ctx.stroke();
          } else {
            ctx.save();
            ctx.globalAlpha = edgeMask;
            ctx.strokeStyle = baseLine;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      if (!reducedMotion) {
        if (isSoftware) {
          const stillSmoothing =
            pointer.active &&
            (Math.abs(pointer.x - smooth.x) > 0.6 || Math.abs(pointer.y - smooth.y) > 0.6);
          if (stillSmoothing || pulses.length > 0) {
            raf = requestAnimationFrame(render);
          } else {
            raf = 0;
          }
        } else {
          raf = requestAnimationFrame(render);
        }
      }
    };

    const scheduleRender = () => {
      if (isSoftware && !raf && !reducedMotion) {
        raf = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      scheduleRender();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!clickPulse || reducedMotion) return;
      pulses.push({ x: event.clientX, y: event.clientY, start: performance.now() });
      scheduleRender();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      scheduleRender();
    };

    const onResize = () => {
      resize();
      if (isSoftware) {
        render(performance.now());
      }
    };

    resize();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [
    accentColor,
    cellGap,
    cellRadius,
    cellSize,
    clickPulse,
    edgeFade,
    isSoftware,
    lightMode,
    lineColor,
    pulseColor,
    spotlight,
    spotlightRadius,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`cursor-grid-bg ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
