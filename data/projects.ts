export type FolioFrame = {
  src: string;
  poster: string | null;
  kind: "video" | "image";
  alt: string;
};

export type FolioProject = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  /** Released work uses real media. Placeholders are labeled in the UI. */
  placeholder: boolean;
  stage: "slides" | "board";
  mask: string;
  frames?: FolioFrame[];
};

export const folioLead =
  "Engagements the studio can describe in public, and entries reserved until the work can be published.";

export const folioProjects: FolioProject[] = [
  {
    slug: "exotic-innovations",
    title: "Exotic Innovations",
    summary: "Retainer — Surya Suresh",
    body: "Surya Suresh keeps Nodewise on retainer. The studio holds a major research and development role in Exotic Innovations. The products themselves are not published.",
    placeholder: false,
    stage: "board",
    mask: "#1d6b45",
  },
  {
    slug: "rail-monitor",
    title: "Rail monitor",
    summary: "Reserved",
    body: "A board that monitors its supply rails and reports a fault before the load is affected. The client and the hardware remain unpublished.",
    placeholder: true,
    stage: "board",
    mask: "#1a6b4a",
  },
  {
    slug: "sealed-node",
    title: "Sealed node",
    summary: "Reserved",
    body: "A wireless node and the housing that keeps weather off the board. Fit, sealing, and antenna clearance are the work. This entry is not a released product.",
    placeholder: true,
    stage: "board",
    mask: "#1a3f8a",
  },
  {
    slug: "line-fixture",
    title: "Line fixture",
    summary: "Reserved",
    body: "A test fixture and the procedure that checks a finished unit against its requirements. Reserved until a real fixture can be shown.",
    placeholder: true,
    stage: "board",
    mask: "#8a3d14",
  },
];
