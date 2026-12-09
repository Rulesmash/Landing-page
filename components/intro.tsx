"use client";

import { useEffect, useRef, useState } from "react";
import { FoldText } from "./fold-text";
import { LogoMark, MARK } from "./logo";
import { MeterWord } from "./segment-pair";

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBack(t: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

type Point = { x: number; y: number; r: number };

function edgePoints(a: Point, b: Point) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = dx / dist;
  const ny = dy / dist;
  return {
    start: { x: a.x + nx * a.r, y: a.y + ny * a.r },
    end: { x: b.x - nx * b.r, y: b.y - ny * b.r },
  };
}

/**
 * Draws the node mark the way Parts/logo-loading.html does, then moves the
 * finished mark into #brand-mark. The draw stays on the canvas; the flight
 * is the SVG used in the header, so the landing mark matches the lockup.
 */
export function Intro() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);
  const wordFlyerRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<() => void>(() => {});
  const [gone, setGone] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const page = document.getElementById("page-root");
    let raf = 0;
    let safety = 0;
    let aborted = false;
    let startedFlight = false;

    const finish = () => {
      if (aborted) return;
      root.classList.add("intro-done");
      page?.removeAttribute("inert");
      setGone(true);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    page?.setAttribute("inert", "");

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      finish();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = MARK.canvas.w * dpr;
    canvas.height = MARK.canvas.h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const outer = MARK.outer;
    const center = MARK.center;
    const all = [...outer, center];
    const connections: [number, number][] = [
      [0, 1],
      [2, 3],
      [0, 4],
      [4, 3],
    ];
    const phase1End = 420;
    const phase2End = 960;
    const phase3End = 1500;
    const textHoldEnd = phase3End + 900;
    const start = performance.now();
    let textShown = false;

    const draw = (now: number) => {
      if (aborted || startedFlight) return;
      const elapsed = now - start;
      ctx.clearRect(0, 0, MARK.canvas.w, MARK.canvas.h);

      const p1 = Math.min(elapsed / phase1End, 1);
      outer.forEach((node, i) => {
        const delay = i * 0.12;
        const t = Math.max(0, (p1 - delay) / 0.6);
        if (t <= 0) return;
        const s = easeOutBack(Math.min(t, 1));
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r * s, 0, Math.PI * 2);
        ctx.strokeStyle = "#366afd";
        ctx.lineWidth = 20;
        ctx.stroke();
      });

      if (elapsed > phase1End) {
        const p2 = Math.min((elapsed - phase1End) / (phase2End - phase1End), 1);
        connections.forEach((conn, i) => {
          const delay = i * 0.15;
          const t = Math.max(0, (p2 - delay) / 0.45);
          if (t <= 0) return;
          const { start: from, end } = edgePoints(all[conn[0]], all[conn[1]]);
          const prog = Math.min(t, 1);
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(from.x + (end.x - from.x) * prog, from.y + (end.y - from.y) * prog);
          ctx.strokeStyle = "#366afd";
          ctx.lineWidth = 16;
          ctx.stroke();
        });
        const centerT = Math.max(0, (p2 - 0.35) / 0.4);
        if (centerT > 0) {
          const s = easeOutBack(Math.min(centerT, 1));
          ctx.beginPath();
          ctx.arc(center.x, center.y, center.r * s, 0, Math.PI * 2);
          ctx.strokeStyle = "#366afd";
          ctx.lineWidth = 16;
          ctx.stroke();
        }
      }

      if (elapsed > phase2End) {
        const p3 = Math.min((elapsed - phase2End) / (phase3End - phase2End), 1);
        const colorProgress = easeOutCubic(p3);
        const gradient = ctx.createLinearGradient(40, 40, 360, 120);
        gradient.addColorStop(0, `rgba(107, 86, 252, ${colorProgress})`);
        gradient.addColorStop(0.48, `rgba(54, 106, 253, ${colorProgress})`);
        gradient.addColorStop(1, `rgba(21, 173, 250, ${colorProgress})`);
        connections.forEach((conn) => {
          const { start: from, end } = edgePoints(all[conn[0]], all[conn[1]]);
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(end.x, end.y);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 18;
          ctx.stroke();
        });
        outer.forEach((node) => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 22;
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.arc(center.x, center.y, center.r, 0, Math.PI * 2);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 18;
        ctx.stroke();
      }

      if (elapsed >= phase3End && !textShown) {
        textShown = true;
        setShowText(true);
      }

      if (elapsed < textHoldEnd) raf = requestAnimationFrame(draw);
      else fly(520);
    };

    const fly = (duration: number) => {
      if (aborted || startedFlight) return;
      startedFlight = true;
      cancelAnimationFrame(raf);
      root.classList.add("intro-flight");
      const mark = document.getElementById("brand-mark");
      const brandWord = document.getElementById("brand-wordmark");
      const flyer = flyerRef.current;
      const wordEl = wordRef.current;
      const wordFlyer = wordFlyerRef.current;
      const backdrop = backdropRef.current;
      if (!mark || !flyer) {
        finish();
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const sx = rect.width / MARK.canvas.w;
      const sy = rect.height / MARK.canvas.h;
      const { view } = MARK;
      const left = rect.left + view.x * sx;
      const top = rect.top + view.y * sy;
      const width = view.w * sx;
      const height = view.h * sy;
      flyer.style.left = `${left}px`;
      flyer.style.top = `${top}px`;
      flyer.style.width = `${width}px`;
      flyer.style.height = `${height}px`;
      flyer.style.visibility = "visible";
      canvas.style.visibility = "hidden";

      const target = mark.getBoundingClientRect();
      const dx = target.left - left;
      const dy = target.top - top;
      const scale = target.width > 0 && width > 0 ? target.width / width : 1;
      const motion = flyer.animate(
        [
          { transform: "translate(0px, 0px) scale(1)" },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        ],
        { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      );

      if (brandWord && wordEl && wordFlyer) {
        const wRect = wordEl.getBoundingClientRect();
        const wTarget = brandWord.getBoundingClientRect();
        wordFlyer.style.left = `${wRect.left}px`;
        wordFlyer.style.top = `${wRect.top}px`;
        wordFlyer.style.width = `${wRect.width}px`;
        wordFlyer.style.height = `${wRect.height}px`;
        wordFlyer.style.visibility = "visible";
        wordEl.style.visibility = "hidden";
        const wDx = wTarget.left - wRect.left;
        const wDy = wTarget.top - wRect.top;
        const wScale = wTarget.width > 0 && wRect.width > 0 ? wTarget.width / wRect.width : 1;
        wordFlyer.animate(
          [
            { transform: "translate(0px, 0px) scale(1)" },
            { transform: `translate(${wDx}px, ${wDy}px) scale(${wScale})` },
          ],
          { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
        );
      }
      backdrop?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.max(380, duration - 60),
        delay: Math.min(160, duration * 0.22),
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      });
      motion.onfinish = () => finish();
    };

    flyRef.current = () => fly(280);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") fly(280);
    };
    window.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(draw);
    const arm = window.setTimeout(() => {
      if (!aborted) root.classList.add("intro-flight");
    }, 400);
    safety = window.setTimeout(finish, 4200);

    return () => {
      aborted = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
      window.clearTimeout(arm);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro">
      <div className="intro-backdrop" ref={backdropRef}>
        <button type="button" className="skip-intro" onClick={() => flyRef.current()}>
          Skip introduction
        </button>
        <div className="intro-stage">
          <canvas ref={canvasRef} aria-hidden="true" />
          <div ref={wordRef} className="intro-wordmark" aria-hidden="true">
            {showText ? (
              <FoldText trigger="mount" split="chars" duration={0.42} stagger={0.025}>
                NODEWISE HARDWARE
              </FoldText>
            ) : (
              <span className="intro-wordmark-placeholder">NODEWISE HARDWARE</span>
            )}
          </div>
        </div>
      </div>
      <div className="flyer" ref={flyerRef} aria-hidden="true">
        <LogoMark className="flyer-mark" />
      </div>
      <div className="flyer flyer-wordmark" ref={wordFlyerRef} aria-hidden="true">
        <MeterWord>NODEWISE HARDWARE</MeterWord>
      </div>
    </div>
  );
}
