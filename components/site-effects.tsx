"use client";

import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; angle: number; start: number };

const SPARK_MS = 420;
const SPARK_COUNT = 8;

export function SiteEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sparks: Spark[] = [];
    let frame = 0;

    const fit = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    fit();
    window.addEventListener("resize", fit);

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        const t = (now - spark.start) / SPARK_MS;
        if (t >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const eased = 1 - (1 - t) * (1 - t);
        const distance = eased * 18;
        const length = 9 * (1 - eased);
        const x1 = spark.x + Math.cos(spark.angle) * distance;
        const y1 = spark.y + Math.sin(spark.angle) * distance;
        const x2 = spark.x + Math.cos(spark.angle) * (distance + length);
        const y2 = spark.y + Math.sin(spark.angle) * (distance + length);
        ctx.strokeStyle = `rgba(54, 106, 253, ${1 - t})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    const onClick = (event: MouseEvent) => {
      const now = performance.now();
      for (let i = 0; i < SPARK_COUNT; i += 1) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          angle: (Math.PI * 2 * i) / SPARK_COUNT,
          start: now,
        });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onEnter = (event: Event) => {
      const target = (event.target as HTMLElement | null)?.closest?.(
        ".text-link, .footer-mail, .glare",
      );
      if (!target || target.querySelector(":scope > .glare-streak")) return;
      const streak = document.createElement("span");
      streak.className = "glare-streak";
      streak.setAttribute("aria-hidden", "true");
      target.appendChild(streak);
      requestAnimationFrame(() => streak.classList.add("is-on"));
    };
    const onLeave = (event: Event) => {
      const target = (event.target as HTMLElement | null)?.closest?.(
        ".text-link, .footer-mail, .glare",
      );
      target?.querySelector(":scope > .glare-streak")?.classList.remove("is-on");
    };

    document.addEventListener("pointerenter", onEnter, true);
    document.addEventListener("pointerleave", onLeave, true);
    return () => {
      document.removeEventListener("pointerenter", onEnter, true);
      document.removeEventListener("pointerleave", onLeave, true);
    };
  }, []);

  return <canvas ref={canvasRef} className="click-spark" aria-hidden="true" />;
}
