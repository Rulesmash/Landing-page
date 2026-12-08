"use client";

import { useEffect, useRef, useState } from "react";
import { folioLead, folioProjects, type FolioProject } from "@/data/projects";
import { SegmentPair } from "./segment-pair";

function Stage({ project }: { project: FolioProject }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);
  const [tilt, setTilt] = useState({ x: 8, y: -18 });

  function showFrame(index: number) {
    const scroller = scrollerRef.current;
    const slide = scroller?.children[index] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setFrame(index);
  }

  function onScroll() {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const index = Math.round(scroller.scrollLeft / scroller.clientWidth);
    setFrame(index);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || project.stage !== "board") return;
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return;
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    setTilt({ x: py * -16, y: px * 28 });
    stageRef.current?.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
    stageRef.current?.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
  }

  function onBoardPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (project.stage !== "board" || event.pointerType === "mouse") return;
    setTilt((current) => ({ x: 10, y: current.y > 18 ? -26 : current.y + 18 }));
  }

  return (
    <div
      ref={stageRef}
      className={`folio-stage folio-stage-${project.stage}`}
      onPointerMove={onPointerMove}
      onPointerUp={onBoardPointerUp}
      style={{ ["--mask" as string]: project.mask }}
    >
      {project.stage === "slides" && project.frames ? (
        <div className="folio-slides" ref={scrollerRef} onScroll={onScroll}>
          {project.frames.map((item) => (
            <figure key={item.src} className="folio-frame">
              {item.kind === "video" ? (
                <video
                  src={item.src}
                  poster={item.poster ?? undefined}
                  muted
                  playsInline
                  loop
                  autoPlay
                  aria-label={item.alt}
                />
              ) : (
                <img src={item.src} alt={item.alt} />
              )}
            </figure>
          ))}
        </div>
      ) : (
        <div className="folio-rig" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <div className="folio-board" aria-hidden="true">
            <svg viewBox="0 0 320 200" className="folio-copper">
              <path d="M28 36 H120 V88 H196 V36 H292" />
              <path d="M28 164 H88 V112 H210 V164 H292" />
              <path d="M64 36 V164" />
              <path d="M248 36 V164" />
              <circle cx="64" cy="36" r="5" />
              <circle cx="248" cy="164" r="5" />
              <rect x="132" y="78" width="56" height="44" rx="3" />
            </svg>
            <span className="folio-chip" />
            <span className="folio-module" />
          </div>
        </div>
      )}
      {project.stage === "slides" ? (
        <div className="folio-dots" role="tablist" aria-label={`${project.title} plates`}>
          {project.frames?.map((item, index) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={index === frame}
              aria-label={`Plate ${index + 1}`}
              className={index === frame ? "is-on" : undefined}
              onClick={() => showFrame(index)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(folioProjects[0].slug);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const chapters = [...root.querySelectorAll<HTMLElement>("[data-slug]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const slug = seen?.target.getAttribute("data-slug");
        if (slug) setActive(slug);
      },
      { threshold: [0.45, 0.7] },
    );
    chapters.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="folio" ref={rootRef}>
      <header className="folio-open shell">
        <h1 id="project-heading">Projects</h1>
        <p>{folioLead}</p>
      </header>
      <div className="folio-layout shell">
        <nav className="folio-index" aria-label="Projects">
          {folioProjects.map((project, index) => (
            <a
              key={project.slug}
              href={`#${project.slug}`}
              aria-current={active === project.slug ? "true" : undefined}
            >
              <SegmentPair
                value={String(index + 1).padStart(2, "0")}
                size="row"
                lit={active === project.slug}
              />
              {project.title}
            </a>
          ))}
        </nav>
        <div className="folio-track">
          {folioProjects.map((project, index) => (
            <article
              key={project.slug}
              id={project.slug}
              data-slug={project.slug}
              className="folio-project"
              aria-labelledby={`${project.slug}-title`}
            >
              <Stage project={project} />
              <div className="folio-copy">
                <h2 id={`${project.slug}-title`}>
                  <SegmentPair
                    value={String(index + 1).padStart(2, "0")}
                    size="row"
                    lit={!project.placeholder}
                  />
                  {project.title}
                </h2>
                <p className="folio-summary">{project.summary}</p>
                <p>{project.body}</p>
                {project.placeholder ? (
                  <p className="folio-hold">Reserved. The client and the hardware are not published.</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
