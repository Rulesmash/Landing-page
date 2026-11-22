"use client";

import { useEffect, useRef, useState } from "react";
import { slides, type Slide } from "@/data/content";
import { useIntroGate } from "./intro-gate";
import { PlateMark } from "./plate-mark";

const kinds = {
  pcb: "pcb",
  enclosure: "enclosure",
  dfm: "dfm",
  prototype: "prototype",
} as const;

const DWELL_MS = 8000;
const SLIDE_MS = 700;

export function Hero() {
  const [position, setPosition] = useState(0);
  const [motion, setMotion] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const [live, setLive] = useState("");
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [reduce, setReduce] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const positionRef = useRef(0);
  const videoNodes = useRef<Map<string, HTMLVideoElement>>(new Map());
  const count = slides.length;
  const logical = position % count;
  const slide = slides[logical];
  const intro = useIntroGate();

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
    const activeId = !intro.play || reduce || position >= count ? null : slides[logical].id;
    videoNodes.current.forEach((node, id) => {
      if (id === activeId) {
        node.play().catch(() => {});
        return;
      }
      node.pause();
      node.currentTime = 0;
    });
  }, [position, reduce, logical, count, intro.play]);

  useEffect(() => {
    if (motion) return;
    const id = window.requestAnimationFrame(() => setMotion(true));
    return () => window.cancelAnimationFrame(id);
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
    const id = window.setInterval(() => {
      const current = positionRef.current >= count ? 0 : positionRef.current;
      const next = current + 1;
      positionRef.current = next;
      setMotion(true);
      setPosition(next);
    }, DWELL_MS);
    return () => window.clearInterval(id);
  }, [playing, epoch, count]);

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
      className="hero"
      aria-roledescription="carousel"
      aria-label="Process evidence"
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
              {[...slides, slides[0]].map((item, plateIndex) => (
                <SlidePlate
                  key={`${item.id}-${plateIndex}`}
                  slide={item}
                  posterOnly={plateIndex === count}
                  loadVideo={
                    intro.load &&
                    !reduce &&
                    plateIndex !== count &&
                    item.id === slides[logical].id
                  }
                  shouldPlay={intro.play && !reduce}
                  isLcp={plateIndex === 0}
                  bindVideo={(node) => {
                    if (!item.video) return;
                    if (node) videoNodes.current.set(item.id, node);
                    else videoNodes.current.delete(item.id);
                  }}
                  broken={Boolean(broken[item.id])}
                  onBroken={() => setBroken((current) => ({ ...current, [item.id]: true }))}
                />
              ))}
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
              <h1>Hardware designed to be built.</h1>
              <p className="scope">
                Mechatronics, IoT, electronics, and mechanical design, taken through DFM to a
                package a factory can build.
              </p>
              <div className="sheet-line">
                <p className="sheet-title">{slide.title}</p>
                <p className="sheet-caption">{slide.caption}</p>
              </div>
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
  posterOnly,
  loadVideo,
  shouldPlay,
  isLcp,
  bindVideo,
  broken,
  onBroken,
}: {
  slide: Slide;
  posterOnly: boolean;
  loadVideo: boolean;
  shouldPlay: boolean;
  isLcp: boolean;
  bindVideo: (node: HTMLVideoElement | null) => void;
  broken: boolean;
  onBroken: () => void;
}) {
  const showVideo = Boolean(slide.video) && loadVideo && !posterOnly && !broken;
  const showPoster = Boolean(slide.poster) && !broken;
  const showImage = Boolean(slide.image) && !showPoster && !broken;
  const pending = !showVideo && !showPoster && !showImage;

  return (
    <div className="plate">
      {showPoster ? (
        <img
          className="plate-photo"
          src={slide.poster ?? ""}
          alt={showVideo ? "" : slide.imageAlt}
          fetchPriority={isLcp ? "high" : undefined}
          loading={isLcp ? "eager" : "lazy"}
          decoding="async"
          aria-hidden={showVideo || undefined}
          onError={onBroken}
        />
      ) : null}
      {showVideo ? (
        <video
          ref={bindVideo}
          className="plate-photo plate-motion"
          src={slide.video ?? ""}
          poster={slide.poster ?? undefined}
          muted
          playsInline
          loop
          preload="auto"
          aria-label={slide.imageAlt}
          onLoadedData={(event) => {
            if (shouldPlay) event.currentTarget.play().catch(() => {});
          }}
          onError={onBroken}
        />
      ) : null}
      {showImage ? (
        <img
          className="plate-photo"
          src={slide.image ?? ""}
          alt={slide.imageAlt}
          loading="lazy"
          decoding="async"
          onError={onBroken}
        />
      ) : null}
      {pending ? (
        <>
          <div className="plate-grid" />
          <PlateMark kind={kinds[slide.id as keyof typeof kinds]} />
          <p className="pending">Photograph pending</p>
        </>
      ) : null}
    </div>
  );
}
