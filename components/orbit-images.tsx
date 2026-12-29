"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";

export type OrbitItem = {
  id: string;
  title: string;
  detail: string;
  image: string;
  imageAlt: string;
  href?: string;
};

export type OrbitImagesProps = {
  items: OrbitItem[];
  speed?: number;
  hoverSpeed?: number;
  showPath?: boolean;
  className?: string;
  directNavigate?: boolean;
};

const FRONT_ANGLE = Math.PI / 2;

function normalizeAngle(rad: number) {
  const twoPi = Math.PI * 2;
  return ((rad % twoPi) + twoPi) % twoPi;
}

function shortestDelta(from: number, to: number) {
  const diff = normalizeAngle(to - from);
  return diff > Math.PI ? diff - Math.PI * 2 : diff;
}

export function OrbitImages({
  items,
  speed = 0.28,
  hoverSpeed = 0.06,
  showPath = true,
  className = "",
  directNavigate = false,
}: OrbitImagesProps) {
  const router = useRouter();
  const count = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const velocityRef = useRef(0);
  const angleRef = useRef(0);
  const targetSnapRef = useRef<number | null>(null);
  const lastActiveRef = useRef(0);
  const redirectingRef = useRef(false);
  const zoomingIndexRef = useRef<number | null>(null);
  const zoomPopRef = useRef({ boost: 0, fade: 1 });
  const lastTapRef = useRef<{ index: number; time: number }>({ index: -1, time: 0 });

  const selectItem = useCallback(
    (index: number) => {
      if (count === 0) return;
      const itemOffset = (index / count) * Math.PI * 2;
      const desiredBase = FRONT_ANGLE - itemOffset;
      const delta = shortestDelta(angleRef.current, desiredBase);
      targetSnapRef.current = angleRef.current + delta;
      setActiveIndex(index);
      lastActiveRef.current = index;
    },
    [count],
  );

  const navigateWithZoom = useCallback(
    (href?: string, index?: number) => {
      if (!href || redirectingRef.current) return;
      if (directNavigate) {
        router.push(href);
        return;
      }
      redirectingRef.current = true;
      const targetIndex = typeof index === "number" ? index : activeIndex;
      selectItem(targetIndex);

      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce) {
        router.push(href);
        return;
      }

      zoomingIndexRef.current = targetIndex;
      zoomPopRef.current = { boost: 0, fade: 1 };
      gsap.to(zoomPopRef.current, {
        boost: 0.28,
        fade: 0.25,
        duration: 0.22,
        ease: "power2.out",
        onComplete: () => {
          router.push(href);
        },
      });
    },
    [activeIndex, router, selectItem],
  );

  useEffect(() => {
    if (count === 0) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastTime = performance.now();

    let didInitialLayout = false;

    const layout = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isPausedHover =
        directNavigate &&
        hoveredRef.current &&
        !draggingRef.current &&
        targetSnapRef.current === null &&
        Math.abs(velocityRef.current) <= 0.01 &&
        hoverSpeed === 0;

      if (didInitialLayout && isPausedHover) {
        raf = requestAnimationFrame(layout);
        return;
      }
      didInitialLayout = true;

      if (!draggingRef.current) {
        if (targetSnapRef.current !== null) {
          const diff = targetSnapRef.current - angleRef.current;
          if (Math.abs(diff) < 0.004) {
            angleRef.current = targetSnapRef.current;
            targetSnapRef.current = null;
          } else {
            angleRef.current += diff * Math.min(1, dt * 7);
          }
        } else if (Math.abs(velocityRef.current) > 0.01) {
          angleRef.current += velocityRef.current * dt;
          velocityRef.current *= 0.92;
        } else if (!reducedMotion) {
          const currentSpeed = hoveredRef.current ? hoverSpeed : speed;
          angleRef.current += currentSpeed * dt;
        }
      }

      const stage = stageRef.current;
      const w = stage?.clientWidth ?? 640;
      const h = stage?.clientHeight ?? 340;
      const rx = Math.max(115, w * 0.37);
      const ry = directNavigate ? Math.max(76, h * 0.34) : Math.max(68, h * 0.29);
      const cx = w / 2;
      const cy = h / 2;

      let closestIndex = 0;
      let closestFront = -Infinity;

      items.forEach((_, index) => {
        const el = itemRefs.current[index];
        if (!el) return;

        const theta = angleRef.current + (index / count) * Math.PI * 2;
        const depth = Math.sin(theta); // -1 (back) to +1 (front)
        const x = cx + rx * Math.cos(theta);
        const y = cy + ry * depth;
        const isZooming = zoomingIndexRef.current === index;
        const scale = 0.72 + ((depth + 1) / 2) * 0.38 + (isZooming ? zoomPopRef.current.boost : 0);
        const opacity = (0.52 + ((depth + 1) / 2) * 0.48) * (isZooming ? zoomPopRef.current.fade : 1);
        const zIndex = isZooming
          ? 99
          : directNavigate && depth < 0.25
            ? Math.round((depth + 1) * 10) + 2
            : Math.round((depth + 1) * 20) + 5;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);

        if (depth > closestFront) {
          closestFront = depth;
          closestIndex = index;
        }
      });

      if (
        targetSnapRef.current === null &&
        !(directNavigate && hoveredRef.current) &&
        closestIndex !== lastActiveRef.current
      ) {
        lastActiveRef.current = closestIndex;
        setActiveIndex(closestIndex);
      }

      raf = requestAnimationFrame(layout);
    };

    raf = requestAnimationFrame(layout);
    return () => cancelAnimationFrame(raf);
  }, [count, directNavigate, hoverSpeed, items, speed]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    draggingRef.current = true;
    targetSnapRef.current = null;
    dragStartXRef.current = event.clientX;
    dragStartAngleRef.current = angleRef.current;
    velocityRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - dragStartXRef.current;
    const nextAngle = dragStartAngleRef.current + dx * 0.0065;
    velocityRef.current = (nextAngle - angleRef.current) * 18;
    angleRef.current = nextAngle;
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div
      className={`orbit-wrap ${className}`.trim()}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div
        ref={stageRef}
        className="orbit-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {showPath && (
          <svg className="orbit-path" viewBox="0 0 640 340" aria-hidden="true">
            <ellipse
              cx="320"
              cy="170"
              rx="236"
              ry="98"
              fill="none"
              stroke="rgba(34, 42, 54, 0.14)"
              strokeWidth="1.25"
              strokeDasharray="5 6"
            />
          </svg>
        )}

        <div
          className={directNavigate ? "orbit-center is-elevated" : "orbit-center"}
          aria-live="polite"
        >
          <span className="orbit-center-kicker">
            {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <h2 className="orbit-center-title">{activeItem.title}</h2>
          <p className="orbit-center-detail">{activeItem.detail}</p>
          {activeItem.href ? (
            <Link
              className="orbit-center-link"
              href={activeItem.href}
              onClick={(e) => {
                if (directNavigate) return;
                e.preventDefault();
                navigateWithZoom(activeItem.href, activeIndex);
              }}
            >
              View service →
            </Link>
          ) : null}
        </div>

        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const nodeClass = isActive ? "orbit-node is-active" : "orbit-node";
          const content = (
            <>
              <img
                src={item.image}
                alt={item.imageAlt}
                width={84}
                height={84}
                draggable={false}
              />
              <span className="orbit-node-label">{item.title}</span>
            </>
          );

          if (directNavigate && item.href) {
            return (
              <Link
                key={item.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                href={item.href}
                draggable={false}
                className={nodeClass}
                aria-label={`${item.title}: ${item.detail}`}
                onMouseEnter={() => {
                  setActiveIndex(index);
                  lastActiveRef.current = index;
                }}
              >
                {content}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              className={nodeClass}
              aria-label={`${item.title}: ${item.detail}`}
              aria-pressed={isActive}
              onClick={() => {
                const now = performance.now();
                const isDoubleTap =
                  lastTapRef.current.index === index &&
                  now - lastTapRef.current.time < 360;
                if (isDoubleTap) {
                  lastTapRef.current = { index: -1, time: 0 };
                  navigateWithZoom(item.href, index);
                  return;
                }
                lastTapRef.current = { index, time: now };
                selectItem(index);
              }}
            >
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}
