"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stages as defaultStages, type Stage } from "@/data/content";
import { ContactSection } from "./contact-section";
import { SegmentPair } from "./segment-pair";

const STEP = 0.28;

export function Studio({
  showCta = true,
  stages = defaultStages,
  instantScroll = false,
}: {
  showCta?: boolean;
  stages?: Stage[];
  instantScroll?: boolean;
}) {
  const lastIndex = Math.max(1, stages.length - 1);
  const pinRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const stage = stages[active] ?? stages[0];

  useEffect(() => {
    const root = pinRef.current;
    if (!root) return;

    let alive = true;
    let ctx: gsap.Context | null = null;
    let observer: MutationObserver | null = null;

    const arm = () => {
      if (!alive || !pinRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      ctx = gsap.context(() => {
        const headerPx = () =>
          document.querySelector(".site-header")?.getBoundingClientRect().height ?? 64;
        const applyHeader = () => {
          const header = headerPx();
          document.documentElement.style.setProperty("--header-stack", `${header}px`);
          return header;
        };
        applyHeader();
        const trigger = ScrollTrigger.create({
          id: "totem",
          trigger: pinRef.current,
          start: () => `top ${applyHeader()}px`,
          end: () => `+=${lastIndex * window.innerHeight * STEP}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / lastIndex,
            duration: 0.22,
            delay: 0,
            directional: true,
            ease: "power2.out",
          },
          onUpdate: (self) => {
            const next = Math.round(self.progress * lastIndex);
            setActive((current) => (current === next ? current : next));
          },
        });
        triggerRef.current = trigger;
      }, pinRef);

      ScrollTrigger.refresh();
    };

    const html = document.documentElement;
    const ready =
      html.classList.contains("intro-done") || !document.querySelector(".intro");

    if (ready) {
      void document.fonts.ready.then(() => {
        if (alive) arm();
      });
    } else {
      observer = new MutationObserver(() => {
        if (!html.classList.contains("intro-done")) return;
        observer?.disconnect();
        observer = null;
        void document.fonts.ready.then(() => {
          if (alive) arm();
        });
      });
      observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      alive = false;
      observer?.disconnect();
      triggerRef.current = null;
      ctx?.revert();
      document.documentElement.style.removeProperty("--header-stack");
    };
  }, [lastIndex]);

  function showStage(index: number) {
    const trigger = triggerRef.current;
    if (!trigger) {
      setActive(index);
      return;
    }
    const top = trigger.start + (index / lastIndex) * (trigger.end - trigger.start);
    if (instantScroll) {
      setActive(index);
      window.scrollTo({ top, behavior: "auto" });
      return;
    }
    trigger.scroll(top);
  }

  return (
    <>
      <section
        ref={pinRef}
        className="totem"
        aria-labelledby="work-heading"
        data-stage={stage.sheet}
      >
        <div className="shell totem-grid">
          <div className="meter-face">
            <SegmentPair value={stage.sheet} size="hero" lit />
            <h1 id="work-heading" className="meter-stage" key={`title-${stage.sheet}`}>
              {stage.title}
            </h1>
            <p className="work-lead" key={`copy-${stage.sheet}`}>
              {stage.record}
            </p>
            <div className="work-essay" key={`essay-${stage.sheet}`}>
              {stage.essay.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <span className="visually-hidden" aria-live="polite">
              {stage.sheet} {stage.title}. {stage.record}. {stage.essay.join(" ")}
            </span>
          </div>
          <ol className="meter-stack">
            {stages.map((item, index) => (
              <li key={item.sheet} className={index === active ? "is-on" : undefined}>
                <button
                  type="button"
                  aria-current={index === active ? "step" : undefined}
                  onClick={() => showStage(index)}
                >
                  <SegmentPair value={item.sheet} size="row" lit={index === active} />
                  <span>
                    {item.title}
                    <span className="meter-stack-record">{item.record}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {showCta && <ContactSection headingAs="h2" />}
    </>
  );
}
