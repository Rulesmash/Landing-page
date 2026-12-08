"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stages, studioLead } from "@/data/content";
import { CONTACT_EMAIL } from "@/data/site";
import { SegmentPair } from "./segment-pair";

const LAST = stages.length - 1;
const STEP = 0.28;

function stageCopy(index: number) {
  if (index === 0) return studioLead;
  return stages[index].record;
}

export function Studio() {
  const pinRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const stage = stages[active];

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
          end: () => `+=${LAST * window.innerHeight * STEP}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / LAST,
            duration: 0.22,
            delay: 0,
            directional: true,
            ease: "power2.out",
          },
          onUpdate: (self) => {
            const next = Math.round(self.progress * LAST);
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
  }, []);

  function showStage(index: number) {
    const trigger = triggerRef.current;
    if (!trigger) {
      setActive(index);
      return;
    }
    const top = trigger.start + (index / LAST) * (trigger.end - trigger.start);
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
              {stageCopy(active)}
            </p>
            <span className="visually-hidden" aria-live="polite">
              {stage.sheet} {stage.title}. {stageCopy(active)}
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
      <section className="workflow-cta" aria-label="Contact">
        <div className="shell">
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
            Contact the studio
          </a>
        </div>
      </section>
    </>
  );
}
