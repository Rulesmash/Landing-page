export type FolioFrame = {
  src: string;
  poster: string | null;
  kind: "video" | "image";
  alt: string;
  caption?: string;
};

export type FolioSection = {
  heading: string;
  items: string[];
};

export type ProjectStudio = "hardware" | "software" | "hybrid";

export type FolioProject = {
  slug: string;
  studio: ProjectStudio;
  title: string;
  subtitle: string;
  summary: string;
  pitch: string;
  body: string;
  tags: string[];
  badge?: string;
  liveUrl?: string;
  /** Released work uses real media. Placeholders are labeled in the UI. */
  placeholder: boolean;
  stage: "glb" | "slides" | "board";
  mask: string;
  glbSrc?: string;
  enclosureGlbSrc?: string;
  frames?: FolioFrame[];
  sections?: FolioSection[];
  outcome?: string;
};

export const folioLead =
  "Hardware designs, embedded firmware, and live software platforms engineered for reliability and clean ownership.";

export const softwareFolioLead =
  "Embedded IoT control apps, financial research terminals, multi-business platforms, and 3D interactive web builds.";

export const folioProjects: FolioProject[] = [
  {
    slug: "solar-bms-iot-tracker",
    studio: "hardware",
    title: "Solar BMS Smart IoT Tracker",
    subtitle: "Kerala IoT / BMS Board (V3 / PCB2)",
    summary: "2-Layer Fab-Ready PCB, TI BQ7693003 + ESP32-WROOM-32E-N4",
    pitch:
      "Li-ion BMS telemetry board engineered for local Indian PCB fabrication and off-the-shelf domestic parts.",
    body: "Cost-optimized 2-layer IoT Battery Management board combining a TI BQ7693003 analog front-end with an embedded ESP32-WROOM-32E-N4 module. Built strictly for monitoring (no pack FETs), local fabrication (LionCircuits / PCB Power), and Indian distribution (Semikart, Tanotis, Robu).",
    tags: ["TI BQ7693003", "ESP32-WROOM-32E-N4", "2-Layer PCB", "DFM / BOM"],
    placeholder: false,
    stage: "glb",
    mask: "#1d6b45",
    glbSrc: "/projects/solar-bms-tracker.glb",
    enclosureGlbSrc: "/models/Enclosure_Assembly_draco.glb",
    sections: [
      {
        heading: "Key Technical Decisions",
        items: [
          "Replaced ESP32 DevKit headers with a directly soldered WROOM-32E-N4 module (4 MB flash, PCB antenna).",
          "Added a 6-pin programming header (3V3-GND-TX0-RX0-EN-IO0) with 100 Ω series protection and on-board BOOT/RST buttons.",
          "Configured the BQ7693003 for factory 3.3 V REGOUT with CRC enabled at I2C address 0x08.",
          "Tied TS1 to VSS through a 10 kΩ resistor only (never driven by GPIO).",
          "Power input via DC-005-2.0 barrel jack (2.0 mm, 3 A) regulated down with an AMS1117-3.3.",
          "Pin mapping: I2C on IO21/IO22, Serial2 on IO16/IO17, relay on IO4, and ALERT on IO18.",
          "Standardized the BOM on Yageo RC thick-film resistors, JST XH connectors (with local alternates), and parts stocked for Kerala/Indian assembly.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Cleaned 18-line fab-ready BOM formatted with mandatory columns for LionCircuits and PCB Power.",
          "Programming guide covering the donor-DevKit UART method, download-mode sequence, and required firmware changes.",
          "2-layer PCB layout sized for low local fab cost and straightforward assembly.",
        ],
      },
    ],
    outcome:
      "A practical BMS monitoring board with reliable ESP32 connectivity, ready for local Indian fabrication and field deployment.",
  },
  {
    slug: "solar-bms-iot-firmware",
    studio: "hybrid",
    title: "Solar BMS IoT (Firmware & Mini SCADA)",
    subtitle: "React Native Control App, WebSocket Telemetry",
    summary: "React Native (started in Kotlin), Live WebSocket SCADA",
    pitch:
      "Mobile SCADA interface that connects directly to the BMS board over WebSockets for live pack monitoring and relay control.",
    body: "Companion mobile app built in React Native (initially prototyped in Kotlin) that talks directly to the Solar BMS Smart IoT Tracker over a WebSocket link. Works as a compact SCADA terminal to read live pack data and switch outputs without relying on a cloud server.",
    tags: ["React Native", "WebSockets", "Mini SCADA", "Kotlin Origin"],
    badge: "SCADA UI",
    placeholder: false,
    stage: "slides",
    mask: "#1a3f8a",
    frames: [
      {
        src: "/projects/solar-bms-app-beta.jpeg",
        poster: null,
        kind: "image",
        alt: "Solar BMS IoT beta mobile application showing live SCADA telemetry and control interface",
        caption: "Beta SCADA telemetry & control interface",
      },
      {
        src: "/projects/solar-bms-app-logo.png",
        poster: null,
        kind: "image",
        alt: "Solar BMS IoT application emblem and brand mark",
        caption: "Application logo",
      },
    ],
    sections: [
      {
        heading: "Architecture & Engineering",
        items: [
          "Started in native Kotlin and moved to React Native for shared cross-platform builds and faster UI updates.",
          "Keeps a persistent WebSocket connection open to the ESP32-WROOM-32E-N4 BMS board for live telemetry updates.",
          "Displays cell and pack readings alongside direct control switches (such as the IO4 relay) in a compact SCADA layout.",
          "Built for local Wi-Fi operation so technicians can check and control battery packs directly on site.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "React Native SCADA client with live WebSocket state handling.",
          "Telemetry and command protocol matching the ESP32 BMS firmware.",
          "Tested beta build and custom app icon.",
        ],
      },
    ],
    outcome:
      "Operators can inspect live BMS readings and toggle board outputs directly from a phone on site.",
  },
  {
    slug: "industrial-dryer-controller",
    studio: "hardware",
    title: "Industrial Dryer Controller Board",
    subtitle: "Commercial Food Dryer: Hardware Architecture & PCB",
    summary: "ATmega328P-PU (DIP-28), 230V AC Isolated, 100% Through-Hole",
    pitch:
      "Through-hole industrial controller built for multi-day thermal runs, mains isolation, and quick field swaps without soldering.",
    body: "Control electronics for a commercial food dryer built for continuous multi-day runs using PID/hysteresis thermal and timer control. Instead of adding wireless features or SMD parts, the board focuses on electrical noise immunity, mains isolation, and fast repair in the field.",
    tags: ["ATmega328P-PU", "230V AC Isolation", "Through-Hole", "EasyEDA 2-Layer"],
    placeholder: false,
    stage: "glb",
    mask: "#8a3d14",
    glbSrc: "/projects/dryer-controller.glb",
    sections: [
      {
        heading: "Key Engineering Highlights",
        items: [
          "100% Through-Hole & Socketed Serviceability: Built around a socketed ATmega328P-PU (DIP-28) on a single 5V rail, so technicians can swap the MCU in the field without desoldering or dealing with dual-voltage regulators.",
          "Mains Protection & Isolated Power: 230V AC input with a series glass fuse (FH1), metal oxide varistor (RS), and Hi-Link HLK-PM01 5V AC-DC module (PWR) with bulk and decoupling capacitors, separated by a physical high-voltage isolation boundary and milling cutouts.",
          "Noise-Hardened Actuator & UI Interfaces: Low-side NPN transistor stages (Q1, Q2) with 1kΩ base drive and 10kΩ pull-downs switch external optocoupled DC-AC Solid State Relays (H_Term, F_Term) without boot glitches. Includes RC-debounced pushbutton inputs (H_BTN1-H_BTN4), dual display headers (H_Disp1, H_Disp2), dual sensor headers (H_Sens1, H_Sens2) with 4.7kΩ pull-ups, and a UART debug header (P1).",
          "Modular & Cost-Conscious Execution: Split across controller, UI, and sensor probe assemblies to keep sensing away from chamber heat and panel controls. Designed in EasyEDA for 2-layer fabrication with domestic parts.",
        ],
      },
    ],
    outcome:
      "A field-serviceable dryer controller that handles noisy mains and multi-day thermal cycles while staying cheap to fabricate and repair locally.",
  },
  {
    slug: "exotic-innovations",
    studio: "hardware",
    title: "Exotic Innovations",
    subtitle: "Retainer: Surya Suresh",
    summary: "Ongoing R&D Retainer, Confidential Hardware",
    pitch: "Ongoing research and hardware development retainer for Exotic Innovations.",
    body: "Surya Suresh keeps Nodewise on retainer. The studio holds a major research and development role in Exotic Innovations. The products themselves are not published.",
    tags: ["R&D Retainer", "Embedded Hardware", "Confidential"],
    badge: "R&D",
    placeholder: false,
    stage: "slides",
    mask: "#2c3440",
    frames: [
      {
        src: "/projects/exotic-innovations.jpg",
        poster: null,
        kind: "image",
        alt: "Exotic Innovations wireless embedded hardware R&D illustration",
        caption: "Wireless embedded hardware R&D",
      },
    ],
    outcome: "Ongoing hardware architecture, schematic capture, and prototype testing under NDA.",
  },
  {
    slug: "whitebull",
    studio: "software",
    title: "Whitebull",
    subtitle: "Indian Equity Research Desk & AI Analysis Showcase",
    summary: "React 19, Vite, TypeScript, Tailwind CSS v4, ECharts & FastAPI/Mistral Origin",
    pitch:
      "Equity research terminal uniting Nifty 50 and Bank Nifty indicators, headline feeds, and horizon-aware AI analysis in one surface.",
    body: "Full-stack equity research desk built to bridge chart terminals and financial news portals without manual context-switching. Combines live-density index KPIs, multi-year price history, technical indicator stacks, and structured AI market reasoning tailored by horizon and risk preference, preserved as an interactive showcase.",
    tags: ["React 19", "TypeScript", "ECharts", "Tailwind CSS v4", "FastAPI / Mistral"],
    badge: "Research Desk",
    liveUrl: "https://whitebull.nodewise.cc",
    placeholder: false,
    stage: "slides",
    mask: "#0f766e",
    frames: [
      {
        src: "/software/projects/whitebull-terminal.png",
        poster: null,
        kind: "image",
        alt: "Whitebull interactive Nifty 50 equity research terminal showing company sparklines, technical indicators, and trend levels",
        caption: "Interactive Nifty 50 desk with sparklines, technical indicators & trend levels",
      },
      {
        src: "/software/projects/whitebull-hero.png",
        poster: null,
        kind: "image",
        alt: "Whitebull case study landing surface and product positioning",
        caption: "Whitebull case study & interactive demo entry",
      },
      {
        src: "/software/projects/whitebull-capabilities.png",
        poster: null,
        kind: "image",
        alt: "Whitebull four research modules: Nifty 50 desk, Bank Nifty twin, AI market analysis, and Stock predictor",
        caption: "Four research modules: Nifty 50, Bank Nifty, AI Market Analysis & Stock Predictor",
      },
    ],
    sections: [
      {
        heading: "Architecture & Capabilities",
        items: [
          "Nifty 50 & Bank Nifty Twin Desks: Index KPI strips, multi-year price history with 20/50 DMA, RSI (14D), MACD, and expandable top-company sparkline rows.",
          "Horizon & Risk Conditioning: Adjusts bias tags, support/resistance ranges, and structured reasoning across Intraday, Swing, 1–3 weeks, and Long-term modes.",
          "AI Market Analysis & Stock Predictor: Structured digest, sectoral rotation chips, news grid, and single-stock entry, stop-loss, and target layouts.",
          "Frontend built with React 19, Vite, TypeScript, Tailwind CSS v4, ECharts, and React Router 7; original production backend engineered with FastAPI, yfinance, and Mistral structured JSON.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Interactive multi-surface web terminal (/app, /app/banknifty, /app/analysis, /app/predictor).",
          "Structured JSON analysis schema and client-derived trend level calculations.",
          "Preserved static showcase with typed demo data packs.",
        ],
      },
    ],
    outcome:
      "Traders and equity researchers inspect charts, technical indicators, headlines, and structured scenario levels in a single workspace.",
  },
  {
    slug: "rupee-rise-ventures",
    studio: "software",
    title: "Rupee Rise Ventures",
    subtitle: "Multi-Business Venture Ecosystem Platform",
    summary: "Next.js App Router, Ambient Video Hero & Multi-Vertical Routing",
    pitch:
      "Multi-vertical corporate platform connecting Capitals, India & Dubai Real Estate, Portfolio Management, and Learning under one brand.",
    body: "Multi-page venture ecosystem engineered for Rupee Rise Ventures across finance, real estate, investment management, and financial education. Pairs ambient video hero plates and editorial typography with structured vertical routing, five-stage methodology, and regional contact paths.",
    tags: ["Next.js", "App Router", "Multi-Vertical Web", "Ambient Video"],
    badge: "Venture Web",
    liveUrl: "https://rupeerise.nodewise.cc/",
    placeholder: false,
    stage: "slides",
    mask: "#786232",
    frames: [
      {
        src: "/software/projects/rupeerise-hero.png",
        poster: null,
        kind: "image",
        alt: "Rupee Rise Ventures dark editorial hero with ambient skyline backdrop",
        caption: "Flagship hero & multi-vertical venture positioning",
      },
      {
        src: "/software/projects/rupeerise-ventures.png",
        poster: null,
        kind: "image",
        alt: "Rupee Rise Ventures four verticals: Capitals, Real Estate, Investors & Portfolio, and Learning",
        caption: "Four connected verticals: Capitals, Real Estate, Investors & Learning",
      },
    ],
    sections: [
      {
        heading: "Architecture & Engineering",
        items: [
          "Multi-Page App Router Architecture: Dedicated routes for About Us, Capitals, Real Estate (India & Dubai), Investors, Learning, and Contact.",
          "Editorial Visual System: High-contrast dark hero with looping ambient video plates transitioning into warm light content bands and self-hosted typography.",
          "Structured Venture Flow: Five-stage methodology (Identify → Assess → Strategize → Execute → Grow), ecosystem figures, testimonials, and interactive FAQ accordion.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Production Next.js App Router website across 7 primary routes.",
          "Vertical-specific landing pages and regional contact routing (Kochi, Trivandrum, Hyderabad, Bangalore).",
          "Optimized static/video media pipeline and SEO metadata.",
        ],
      },
    ],
    outcome:
      "Routes founders, investors, real estate buyers, and learners into specialized verticals from a cohesive flagship site.",
  },
  {
    slug: "titan-residences",
    studio: "software",
    title: "Titan Residences",
    subtitle: "3D Interactive Real Estate Showcase",
    summary: "Next.js, WebGL 3D Tower & Interactive Floorplan Blueprints",
    pitch:
      "Scroll-choreographed 24-story 3D WebGL tower experience with interactive room showrooms and rotatable 3D wall-division blueprints.",
    body: "Immersive 3D real estate platform presenting a 24-story luxury residential tower through scroll-driven WebGL camera choreography, tier-by-tier collection switching, interior room directories, and an interactive 3D blueprint inspector with clickable room hotspots.",
    tags: ["Next.js", "WebGL 3D", "Interactive Blueprint", "Real Estate"],
    badge: "3D WebGL",
    liveUrl: "https://titan-bigs.vercel.app",
    placeholder: false,
    stage: "slides",
    mask: "#8a6d29",
    frames: [
      {
        src: "/software/projects/titan-hero.png",
        poster: null,
        kind: "image",
        alt: "Titan Residences scroll-driven 3D WebGL 24-story architectural tower hero",
        caption: "Scroll-choreographed 24-story WebGL 3D architectural tower",
      },
      {
        src: "/software/projects/titan-residences.png",
        poster: null,
        kind: "image",
        alt: "Titan Residences Sky Mansions collection and interactive room directory",
        caption: "Residential collections switcher & room directory",
      },
      {
        src: "/software/projects/titan-blueprint-3d.png",
        poster: null,
        kind: "image",
        alt: "Titan Residences interactive 3D wall-division blueprint modal with clickable room hotspots",
        caption: "Rotatable 3D wall-division floorplan blueprint with room hotspots",
      },
    ],
    sections: [
      {
        heading: "Architecture & 3D Features",
        items: [
          "Scroll-Driven WebGL Tower Scene: Real-time 3D architectural tower with obsidian sky, reflective bronze/glass framing, animated metrics, and scroll-linked ascent.",
          "Interactive 3D Blueprint Modal: Orbitable and zoomable 3D wall-division floorplan synced with clickable room hotspots (01–04).",
          "Collection & Room Showroom: Live tier tabs (Sky Mansions, Duplex Penthouses, The Titan Crown), amenity showcases, Web Audio atmosphere toggle, and private viewing request form.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Next.js web application with integrated WebGL 3D tower and interactive floorplan inspector.",
          "Multi-collection room directory and private viewing reservation workflow.",
          "Responsive asset optimization and ambient audio controls.",
        ],
      },
    ],
    outcome:
      "Prospective buyers explore the 3D tower architecture, switch residential tiers, and inspect rotatable floorplan blueprints before booking a private viewing.",
  },
];
