"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { slides as defaultSlides, type Slide } from "@/data/content";
import { useIntroGate } from "./intro-gate";
import { PlateMark } from "./plate-mark";

const DWELL_MS = 8000;
const FIRST_DWELL_MS = DWELL_MS - 1000;
const SLIDE_MS = 700;

export function Hero({
  slides = defaultSlides,
  ariaLabel = "Studio work",
  fit = "default",
}: {
  slides?: Slide[];
  ariaLabel?: string;
  fit?: "default" | "software";
}) {
  const [position, setPosition] = useState(0);
  const [motion, setMotion] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const [live, setLive] = useState("");
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [reduce, setReduce] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [settledPosition, setSettledPosition] = useState(0);
  const positionRef = useRef(0);
  const prevPositionRef = useRef(0);
  const videoNodes = useRef<Map<number, HTMLVideoElement>>(new Map());
  const resetTimerRef = useRef<number | null>(null);
  const count = slides.length;
  const logical = position % count;
  const slide = slides[logical];
  const intro = useIntroGate();

  const registerVideo = useCallback((plateIndex: number, node: HTMLVideoElement | null) => {
    if (node) videoNodes.current.set(plateIndex, node);
    else videoNodes.current.delete(plateIndex);
  }, []);

  const markBroken = useCallback((id: string) => {
    setBroken((current) => (current[id] ? current : { ...current, [id]: true }));
  }, []);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      media.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const prev = prevPositionRef.current;
    prevPositionRef.current = position;

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    if (!intro.play || reduce || hidden) {
      videoNodes.current.forEach((node) => {
        node.pause();
      });
      return;
    }

    const activePlates =
      position === count ? new Set([0, count]) : new Set([position]);

    videoNodes.current.forEach((node, plateIndex) => {
      if (activePlates.has(plateIndex) && node.paused) {
        node.play().catch(() => {});
      }
    });

    const resetInactive = () => {
      setSettledPosition(position);
      videoNodes.current.forEach((node, plateIndex) => {
        if (activePlates.has(plateIndex)) return;
        node.pause();
        if (node.currentTime !== 0) node.currentTime = 0;
      });
    };

    // Instant wrap jumps (4 -> 0 or 0 -> 3) move the previous plate offscreen right away.
    // Animated slides wait until the 700ms transition finishes so outgoing video doesn't freeze mid-slide.
    const wasInstantWrap =
      (prev === count && position !== count) ||
      (prev === 0 && position === count - 1);
    if (wasInstantWrap) {
      resetInactive();
      return;
    }

    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      resetInactive();
    }, SLIDE_MS + 60);

    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, [position, reduce, count, intro.play, hidden]);

  useEffect(() => {
    if (motion) return;
    let inner = 0;
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => setMotion(true));
    });
    return () => {
      window.cancelAnimationFrame(outer);
      if (inner) window.cancelAnimationFrame(inner);
    };
  }, [motion]);

  useEffect(() => {
    if (position !== count) return;
    const id = window.setTimeout(() => {
      if (positionRef.current !== count) return;
      positionRef.current = 0;
      setMotion(false);
      setPosition(0);
    }, SLIDE_MS + 40);
    return () => window.clearTimeout(id);
  }, [position, count]);

  const playing = intro.play && !reduce && !userPaused && !hidden && !drag;

  useEffect(() => {
    if (!playing) return;
    if (positionRef.current === count) return;
    const dwell = positionRef.current === 0 ? FIRST_DWELL_MS : DWELL_MS;
    const id = window.setTimeout(() => {
      const now = positionRef.current >= count ? 0 : positionRef.current;
      const next = now + 1;
      positionRef.current = next;
      setMotion(true);
      setPosition(next);
    }, dwell);
    return () => window.clearTimeout(id);
  }, [playing, epoch, count, position]);

  function step(delta: number, announce: boolean) {
    const onClone = positionRef.current === count;
    const current = onClone ? 0 : positionRef.current;
    let next = current + delta;
    if (next > count) next = count;
    if (next < 0) next = count - 1;
    const wrapBack = delta < 0 && current === 0;
    positionRef.current = next;
    setMotion(!(onClone || wrapBack));
    setPosition(next);
    setEpoch((value) => value + 1);
    if (announce) {
      const target = slides[(current + delta + count) % count];
      setLive(`${target.sheet} ${target.title}. ${target.caption}`);
    }
  }

  function onTrackTransitionEnd(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (positionRef.current !== count) return;
    positionRef.current = 0;
    setMotion(false);
    setPosition(0);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1, true);
    }
  }

  return (
    <section
      className={fit === "software" ? "hero hero-software" : "hero"}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" || (event.target as HTMLElement).closest("button")) return;
        setDrag({ x: event.clientX, y: event.clientY });
      }}
      onPointerUp={(event) => {
        if (!drag) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        setDrag(null);
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
        step(dx < 0 ? 1 : -1, true);
      }}
    >
      <figure className="frame">
          <div className="plate-window">
            <div
              className={motion && !reduce ? "plate-track" : "plate-track is-instant"}
              style={{ transform: `translateX(-${position * 100}%)` }}
              onTransitionEnd={onTrackTransitionEnd}
            >
              {[...slides, slides[0]].map((item, plateIndex) => {
                const isLcp = plateIndex === 0;
                const isClone = plateIndex === count;
                const loadPlateVideo =
                  !reduce && (isLcp ? intro.load : intro.play);
                const isActive =
                  intro.play &&
                  !reduce &&
                  !hidden &&
                  (position === count ? isLcp || isClone : plateIndex === position);
                const panRunning =
                  intro.play &&
                  !reduce &&
                  !hidden &&
                  (plateIndex === position || plateIndex === settledPosition);

                return (
                  <SlidePlate
                    key={`${item.id}-${plateIndex}`}
                    slide={item}
                    plateIndex={plateIndex}
                    loadVideo={loadPlateVideo}
                    eagerPoster={isLcp || intro.play}
                    isLcp={isLcp}
                    isActive={isActive}
                    panRunning={panRunning}
                    registerVideo={registerVideo}
                    videoBroken={Boolean(broken[`${item.id}:video`])}
                    imageBroken={Boolean(broken[`${item.id}:image`])}
                    onVideoBroken={(id) => markBroken(`${id}:video`)}
                    onImageBroken={(id) => markBroken(`${id}:image`)}
                  />
                );
              })}
            </div>
          </div>
          <button type="button" className="swipe swipe-prev" aria-label="Previous sheet" onClick={() => step(-1, true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.5 5.5 8 12l6.5 6.5" />
            </svg>
          </button>
          <button type="button" className="swipe swipe-next" aria-label="Next sheet" onClick={() => step(1, true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 5.5 16 12l-6.5 6.5" />
            </svg>
          </button>
          <div className="frame-ui">
            <figcaption className="titleblock">
              <p className="sheet-title">{slide.title}</p>
              <p className="sheet-caption">{slide.caption}</p>
            </figcaption>
            <div className="sheet-meta">
              <p className="index">
                <span className="now">{slide.sheet}</span>
                <span> / {slides[slides.length - 1].sheet}</span>
              </p>
              <button
                type="button"
                className="play-toggle"
                aria-pressed={userPaused}
                aria-label={userPaused ? "Play the sheets" : "Pause the sheets"}
                onClick={() => setUserPaused((value) => !value)}
              >
                {userPaused ? (
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.2 1.6 10.2 6 3.2 10.4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.4 1.5h2.2v9H2.4zm5 0h2.2v9H7.4z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </figure>
      <p className="visually-hidden" aria-live="polite">
        {live}
      </p>
    </section>
  );
}

function SlidePlate({
  slide,
  plateIndex,
  loadVideo,
  eagerPoster,
  isLcp,
  isActive,
  panRunning,
  registerVideo,
  videoBroken,
  imageBroken,
  onVideoBroken,
  onImageBroken,
}: {
  slide: Slide;
  plateIndex: number;
  loadVideo: boolean;
  eagerPoster: boolean;
  isLcp: boolean;
  isActive: boolean;
  panRunning: boolean;
  registerVideo: (plateIndex: number, node: HTMLVideoElement | null) => void;
  videoBroken: boolean;
  imageBroken: boolean;
  onVideoBroken: (id: string) => void;
  onImageBroken: (id: string) => void;
}) {
  const showVideo = Boolean(slide.video) && loadVideo && !videoBroken;
  const showPoster = Boolean(slide.poster) && !videoBroken && !imageBroken;
  const showImage = Boolean(slide.image) && !showPoster && !imageBroken;
  const pending = !showVideo && !showPoster && !showImage;

  const videoRef = useCallback(
    (node: HTMLVideoElement | null) => registerVideo(plateIndex, node),
    [registerVideo, plateIndex],
  );
  const handleVideoError = useCallback(
    () => onVideoBroken(slide.id),
    [onVideoBroken, slide.id],
  );
  const handleImageError = useCallback(
    () => onImageBroken(slide.id),
    [onImageBroken, slide.id],
  );

  return (
    <div className="plate">
      {showPoster ? (
        <img
          className="plate-photo"
          src={slide.poster ?? ""}
          alt={showVideo ? "" : slide.imageAlt}
          fetchPriority={isLcp ? "high" : undefined}
          loading={eagerPoster ? "eager" : "lazy"}
          decoding="async"
          aria-hidden={showVideo || undefined}
          onError={handleImageError}
        />
      ) : null}
      {showVideo ? (
        <video
          ref={videoRef}
          className="plate-photo plate-motion"
          src={slide.video ?? ""}
          poster={slide.poster ?? undefined}
          muted
          playsInline
          loop
          preload="auto"
          aria-label={slide.imageAlt}
          onCanPlay={(event) => {
            if (isActive && event.currentTarget.paused) {
              event.currentTarget.play().catch(() => {});
            }
          }}
          onError={handleVideoError}
        />
      ) : null}
      {showImage ? (
        slide.pan ? (
          <div className={panRunning ? "plate-pan is-running" : "plate-pan"}>
            <div className="plate-pan-x">
              <div className="plate-pan-y">
                <img
                  className="plate-pan-img"
                  src={slide.image ?? ""}
                  alt={slide.imageAlt}
                  loading={eagerPoster ? "eager" : "lazy"}
                  decoding="async"
                  onError={handleImageError}
                />
              </div>
            </div>
          </div>
        ) : (
          <img
            className="plate-photo"
            src={slide.image ?? ""}
            alt={slide.imageAlt}
            loading={eagerPoster ? "eager" : "lazy"}
            decoding="async"
            onError={handleImageError}
          />
        )
      ) : null}
      {pending ? (
        <>
          <PlateMark kind={slide.id} />
          <p className="pending">Visual plate to follow</p>
        </>
      ) : null}
    </div>
  );
}
