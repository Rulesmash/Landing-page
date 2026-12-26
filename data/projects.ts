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
  "Hardware designs, embedded firmware, business software systems, and industrial control platforms built for reliability and clean ownership.";

export const softwareFolioLead =
  "Connected IoT control apps, custom ERP & CRM platforms, and AI workflow automation built for real operational use.";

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
    slug: "custom-erp-operations-platform",
    studio: "software",
    title: "Custom ERP & Operations Platform",
    subtitle: "Architecture Reference: Inventory, Production & Order Control",
    summary: "Next.js, PostgreSQL, Role-Based Ops & Automated Ledger",
    pitch:
      "Unified operational system replacing fragmented spreadsheets across warehouse stock, production batches, and vendor purchase orders.",
    body: "Representative business software architecture engineered to centralize inventory, BOM allocation, purchase orders, and dispatch checks into one role-scoped web platform with full database and source ownership.",
    tags: ["Next.js", "PostgreSQL", "ERP Architecture", "Role Access"],
    badge: "ERP Preview",
    placeholder: true,
    stage: "slides",
    mask: "#1a3f8a",
    frames: [
      {
        src: "/software/projects/erp-operations-ui.svg",
        poster: null,
        kind: "image",
        alt: "Custom ERP operations platform architecture preview showing inventory, batch tracking, and order ledger",
        caption: "Representative ERP architecture preview (drop live screenshots to replace)",
      },
    ],
    sections: [
      {
        heading: "System Scope & Capabilities",
        items: [
          "Single-source inventory ledger tracking raw materials, reserved stock, and finished assemblies across stages.",
          "Automated low-stock alerts, purchase order generation, and supplier delivery reconciliation.",
          "Granular operator, supervisor, and finance permissions with immutable audit trails.",
          "Clean CSV/Excel legacy data import and automated accounting exports.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Normalized PostgreSQL schema and typed API layer.",
          "Responsive operations console and admin reporting views.",
          "Deployment configuration, backups, and full source code handoff.",
        ],
      },
    ],
    outcome:
      "Eliminates manual spreadsheet reconciliation and gives operations teams real-time stock and margin visibility.",
  },
  {
    slug: "crm-customer-pipeline-system",
    studio: "software",
    title: "CRM & Customer Pipeline Platform",
    subtitle: "Architecture Reference: Sales, Support & SLA Visibility",
    summary: "Custom Pipelines, Email/Messaging Sync & Reporting",
    pitch:
      "Bespoke CRM and customer lifecycle workspace connecting inbound inquiries, quotes, support tickets, and follow-up automations.",
    body: "Representative customer platform built so sales and support teams work from one shared timeline — syncing emails, messaging notifications, quote status, and account ownership without off-the-shelf seat bloat.",
    tags: ["React", "Supabase", "Webhooks", "Pipeline CRM"],
    badge: "CRM Preview",
    placeholder: true,
    stage: "slides",
    mask: "#2558f5",
    frames: [
      {
        src: "/software/projects/crm-pipeline-ui.svg",
        poster: null,
        kind: "image",
        alt: "CRM customer pipeline architecture preview showing deal stages, SLA timers, and account health",
        caption: "Representative CRM architecture preview",
      },
    ],
    sections: [
      {
        heading: "System Scope & Capabilities",
        items: [
          "Custom pipeline stages mapped to actual quoting, scoping, and delivery milestones.",
          "Two-way email and messaging triggers for follow-ups, quote reminders, and ticket escalations.",
          "Executive conversion, response-time, and account revenue dashboards.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Custom CRM web application with role-based team workspaces.",
          "Automated webhook integrations for inbound forms and billing events.",
          "Full repository handover and administrator guide.",
        ],
      },
    ],
    outcome:
      "Shorter response cycles and clear visibility across every active lead and customer account.",
  },
  {
    slug: "ai-document-workflow-engine",
    studio: "software",
    title: "AI Document & Workflow Engine",
    subtitle: "Architecture Reference: Extraction, Classification & Automation",
    summary: "Gemini / Mistral Pipelines, Structured JSON & Human Review",
    pitch:
      "Automated intake pipeline that parses invoices, technical specs, and support threads directly into ERP and CRM records.",
    body: "Representative AI integration and business automation architecture combining schema-validated LLM extraction, grounded internal retrieval, and deterministic workflow routing with human approval gates for low-confidence items.",
    tags: ["Gemini", "Mistral", "RAG", "n8n / Workers"],
    badge: "AI Preview",
    placeholder: true,
    stage: "slides",
    mask: "#15adfa",
    frames: [
      {
        src: "/software/projects/ai-workflow-ui.svg",
        poster: null,
        kind: "image",
        alt: "AI document extraction and workflow automation architecture diagram",
        caption: "Representative AI workflow architecture preview",
      },
    ],
    sections: [
      {
        heading: "System Scope & Capabilities",
        items: [
          "Extracts line items, quantities, vendor codes, and dates from incoming PDFs into validated JSON.",
          "Routes high-confidence records straight to ERP/CRM and queues exceptions for one-click review.",
          "Includes evaluation benchmarks, token cost caps, and full retry/error logging.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Extraction and retrieval backend integrated with internal APIs.",
          "Human review queue and evaluation test suite.",
          "Monitoring dashboard and documented source repository.",
        ],
      },
    ],
    outcome:
      "Removes hours of repetitive data entry while keeping human control over edge cases.",
  },
];
