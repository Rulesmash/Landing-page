"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  folioLead,
  folioProjects,
  softwareFolioLead,
  type FolioProject,
} from "@/data/projects";
import { EnclosureViewer } from "./enclosure-viewer";
import { GlbSnapshot } from "./glb-snapshot";
import { GlbViewer } from "./glb-viewer";
import { SegmentPair } from "./segment-pair";

export type StudioFilter = "all" | "hardware" | "software";

function MiniBoardPreview({ mask }: { mask: string }) {
  return (
    <div className="folio-thumb-board" style={{ ["--mask" as string]: mask }} aria-hidden="true">
      <svg viewBox="0 0 160 100" className="folio-thumb-copper">
        <path d="M14 22 H58 V46 H98 V22 H146" />
        <path d="M14 78 H44 V54 H106 V78 H146" />
        <path d="M34 22 V78" />
        <path d="M124 22 V78" />
        <circle cx="34" cy="22" r="3.2" />
        <circle cx="124" cy="78" r="3.2" />
        <rect x="64" y="38" width="32" height="24" rx="2" />
      </svg>
    </div>
  );
}

function ModalStage({
  project,
  viewMode,
  onChangeMode,
}: {
  project: FolioProject;
  viewMode: "pcb" | "enclosure";
  onChangeMode: (mode: "pcb" | "enclosure") => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);
  const [tilt, setTilt] = useState({ x: 8, y: -18 });

  useEffect(() => {
    setFrame(0);
    setTilt({ x: 8, y: -18 });
  }, [project.slug]);

  const totalFrames = project.frames?.length ?? 0;

  function stepFrame(delta: number) {
    if (totalFrames <= 1) return;
    setFrame((prev) => (prev + delta + totalFrames) % totalFrames);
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

  if (project.stage === "glb" && project.glbSrc) {
    const hasEnclosure = Boolean(project.enclosureGlbSrc);
    const showEnclosure = hasEnclosure && viewMode === "enclosure";

    return (
      <div className="folio-modal-stage">
        {hasEnclosure ? (
          <div className="folio-stage-tabs" role="tablist" aria-label="3D model view">
            <button
              type="button"
              role="tab"
              aria-selected={!showEnclosure}
              className={`glb-btn ${!showEnclosure ? "is-on" : ""}`}
              onClick={() => onChangeMode("pcb")}
            >
              Bare PCB
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showEnclosure}
              className={`glb-btn ${showEnclosure ? "is-on" : ""}`}
              onClick={() => onChangeMode("enclosure")}
            >
              With Enclosure
            </button>
          </div>
        ) : null}
        {showEnclosure && project.enclosureGlbSrc ? (
          <EnclosureViewer src={project.enclosureGlbSrc} title={project.title} />
        ) : (
          <GlbViewer src={project.glbSrc} title={project.title} />
        )}
      </div>
    );
  }

  if (project.stage === "slides" && project.frames && project.frames.length > 0) {
    const activeFrame = project.frames[frame] ?? project.frames[0];
    return (
      <div className="folio-modal-stage folio-carousel">
        <figure className="folio-carousel-figure">
          <img src={activeFrame.src} alt={activeFrame.alt} />
          {activeFrame.caption ? (
            <figcaption className="folio-carousel-caption">{activeFrame.caption}</figcaption>
          ) : null}
        </figure>
        {totalFrames > 1 ? (
          <div className="folio-carousel-bar">
            <div className="folio-carousel-dots" role="tablist" aria-label={`${project.title} images`}>
              {project.frames.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === frame}
                  aria-label={`View image ${idx + 1}`}
                  className={idx === frame ? "is-on" : undefined}
                  onClick={() => setFrame(idx)}
                />
              ))}
            </div>
            <div className="folio-carousel-nav">
              <button
                type="button"
                className="glb-btn"
                onClick={() => stepFrame(-1)}
                aria-label="Previous image"
              >
                Prev
              </button>
              <span className="folio-carousel-count">
                {frame + 1} / {totalFrames}
              </span>
              <button
                type="button"
                className="glb-btn"
                onClick={() => stepFrame(1)}
                aria-label="Next image"
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="folio-modal-stage folio-stage-board"
      onPointerMove={onPointerMove}
      style={{ ["--mask" as string]: project.mask }}
    >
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
    </div>
  );
}

export function Portfolio({
  initialStudio = "all",
  heading = "Projects",
  lead,
}: {
  initialStudio?: StudioFilter;
  heading?: string;
  lead?: string;
}) {
  const [studioFilter, setStudioFilter] = useState<StudioFilter>(initialStudio);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"pcb" | "enclosure">("pcb");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get("studio");
    if (param === "hardware" || param === "software" || param === "all") {
      setStudioFilter(param);
    }
  }, []);

  const visibleProjects = useMemo(() => {
    if (studioFilter === "all") return folioProjects;
    return folioProjects.filter(
      (p) => p.studio === studioFilter || p.studio === "hybrid",
    );
  }, [studioFilter]);

  const selectedIndex = selectedSlug
    ? visibleProjects.findIndex((p) => p.slug === selectedSlug)
    : -1;
  const selectedProject =
    selectedIndex >= 0
      ? visibleProjects[selectedIndex]
      : folioProjects.find((p) => p.slug === selectedSlug) ?? null;

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedSlug(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  function openProject(slug: string, mode: "pcb" | "enclosure" = "pcb") {
    setViewMode(mode);
    setSelectedSlug(slug);
  }

  function stepProject(delta: number) {
    if (selectedIndex < 0 || visibleProjects.length === 0) return;
    const nextIdx =
      (selectedIndex + delta + visibleProjects.length) % visibleProjects.length;
    setViewMode("pcb");
    setSelectedSlug(visibleProjects[nextIdx].slug);
  }

  const activeLead =
    lead ?? (studioFilter === "software" ? softwareFolioLead : folioLead);

  return (
    <div className="folio">
      <header className="folio-open shell">
        <h1 id="project-heading">{heading}</h1>
        <p>{activeLead}</p>
        <div className="folio-filter-bar" role="tablist" aria-label="Filter projects by studio">
          {(
            [
              ["all", "All work"],
              ["hardware", "Hardware"],
              ["software", "Software & IoT"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={studioFilter === key}
              className={`folio-filter-btn ${studioFilter === key ? "is-on" : ""}`}
              onClick={() => setStudioFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <section className="folio-list-wrap shell" aria-label="Project list">
        <div className="folio-list">
          {visibleProjects.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const actionLabel =
              project.stage === "glb"
                ? "Inspect 3D & brief"
                : project.stage === "slides"
                  ? project.studio === "software"
                    ? "Inspect architecture & brief"
                    : "View app & brief"
                  : "Open brief";

            return (
              <article
                key={project.slug}
                id={project.slug}
                className="folio-row"
              >
                <div
                  className="folio-row-btn"
                  onClick={() => openProject(project.slug, "pcb")}
                >
                  <div className="folio-row-index">
                    <SegmentPair value={num} size="row" lit={!project.placeholder} />
                  </div>

                  <div className="folio-row-thumb">
                    {project.stage === "slides" && project.frames?.[0] ? (
                      <div className="folio-thumb-img">
                        <img src={project.frames[0].src} alt="" />
                        <span className="folio-thumb-badge">{project.badge ?? "Gallery"}</span>
                      </div>
                    ) : project.stage === "glb" && project.glbSrc ? (
                      <div className="folio-thumb-pcb">
                        <GlbSnapshot
                          src={project.glbSrc}
                          alt={`${project.title} 3D PCB preview`}
                          fallback={<MiniBoardPreview mask={project.mask} />}
                        />
                        <span className="folio-thumb-badge">{project.badge ?? "3D PCB"}</span>
                      </div>
                    ) : (
                      <div className="folio-thumb-pcb">
                        <MiniBoardPreview mask={project.mask} />
                        <span className="folio-thumb-badge">{project.badge ?? "R&D"}</span>
                      </div>
                    )}
                  </div>

                  <div className="folio-row-main">
                    <div className="folio-row-head">
                      <h2>{project.title}</h2>
                      <span className="folio-row-sub">{project.subtitle}</span>
                      {project.placeholder ? (
                        <span className="folio-tag folio-tag-preview">Reference Scope</span>
                      ) : null}
                    </div>
                    <p className="folio-row-pitch">{project.pitch}</p>
                    <div className="folio-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="folio-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="folio-row-cta">
                    {project.enclosureGlbSrc ? (
                      <button
                        type="button"
                        className="folio-cta-pill folio-cta-enclosure"
                        onClick={(e) => {
                          e.stopPropagation();
                          openProject(project.slug, "enclosure");
                        }}
                        aria-label={`View ${project.title} with enclosure`}
                      >
                        View Enclosure <span aria-hidden="true">→</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className="folio-cta-pill"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProject(project.slug, "pcb");
                      }}
                      aria-label={`Open ${project.title} details`}
                    >
                      {actionLabel} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {selectedProject ? (
        <div
          className="folio-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="folio-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlug(null);
          }}
        >
          <div className="folio-modal">
            <header className="folio-modal-header">
              <div className="folio-modal-title-group">
                <SegmentPair
                  value={String((selectedIndex >= 0 ? selectedIndex : 0) + 1).padStart(2, "0")}
                  size="row"
                  lit
                />
                <div>
                  <h2 id="folio-modal-title">{selectedProject.title}</h2>
                  <p className="folio-modal-sub">{selectedProject.subtitle}</p>
                </div>
              </div>
              <div className="folio-modal-header-actions">
                <button
                  type="button"
                  className="folio-modal-step"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project"
                  data-cursor-label="Previous project"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="folio-modal-step"
                  onClick={() => stepProject(1)}
                  aria-label="Next project"
                  data-cursor-label="Next project"
                >
                  →
                </button>
                <button
                  type="button"
                  className="folio-modal-close"
                  onClick={() => setSelectedSlug(null)}
                  aria-label="Close project brief"
                  data-cursor-label="Close brief"
                >
                  Close ✕
                </button>
              </div>
            </header>

            <div className="folio-modal-body">
              <div className="folio-modal-visual">
                <ModalStage
                  project={selectedProject}
                  viewMode={viewMode}
                  onChangeMode={setViewMode}
                />
                <div className="folio-tags folio-modal-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="folio-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="folio-modal-copy">
                <div className="folio-modal-pitch">
                  <span className="folio-kicker">Summary</span>
                  <p>{selectedProject.pitch}</p>
                </div>

                <div className="folio-modal-section">
                  <h3>Overview</h3>
                  <p>{selectedProject.body}</p>
                </div>

                {selectedProject.sections?.map((sec) => (
                  <div key={sec.heading} className="folio-modal-section">
                    <h3>{sec.heading}</h3>
                    <ul>
                      {sec.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {selectedProject.outcome ? (
                  <div className="folio-modal-outcome">
                    <span className="folio-kicker">Outcome</span>
                    <p>{selectedProject.outcome}</p>
                  </div>
                ) : null}

                <div className="folio-modal-footer">
                  <Link
                    href={
                      studioFilter === "software" || selectedProject.studio === "software"
                        ? "/contact?studio=software"
                        : "/contact"
                    }
                    className="text-link text-link-primary"
                  >
                    Discuss a project →
                  </Link>
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Visit live site ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
