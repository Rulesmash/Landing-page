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

export type FolioProject = {
  slug: string;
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
  frames?: FolioFrame[];
  sections?: FolioSection[];
  outcome?: string;
};

export const folioLead =
  "Production-oriented PCB designs, embedded firmware, and industrial control systems engineered for local manufacturing and real-world reliability.";

export const folioProjects: FolioProject[] = [
  {
    slug: "solar-bms-iot-tracker",
    title: "Solar BMS Smart IoT Tracker",
    subtitle: "Kerala IoT / BMS Board (V3 / PCB2)",
    summary: "2-Layer Fab-Ready PCB · TI BQ7693003 + ESP32-WROOM-32E-N4",
    pitch:
      "Production-oriented Li-ion BMS telemetry board engineered from the ground up for Indian PCB fabrication and local component distribution.",
    body: "Designed and fab-ready engineered a cost-optimized 2-layer IoT Battery Management board combining a TI BQ7693003 analog front-end with an embedded ESP32-WROOM-32E-N4 module. The board targets monitoring (no pack FETs), local manufacturing (LionCircuits / PCB Power), and readily available Indian distribution (Semikart, Tanotis, Robu).",
    tags: ["TI BQ7693003", "ESP32-WROOM-32E-N4", "2-Layer PCB", "DFM / BOM"],
    placeholder: false,
    stage: "glb",
    mask: "#1d6b45",
    glbSrc: "/projects/solar-bms-tracker.glb",
    sections: [
      {
        heading: "Key Technical Decisions",
        items: [
          "Moved from ESP32 DevKit headers to a fully embedded WROOM-32E-N4 (4 MB flash, PCB antenna).",
          "Dedicated 6-pin programming header (3V3-GND-TX0-RX0-EN-IO0) with 100 Ω series protection and on-board BOOT/RST buttons.",
          "BQ7693003 configured for factory 3.3 V REGOUT + CRC, I2C address 0x08.",
          "Careful handling of the TS1 pin (10 kΩ to VSS only — never driven by GPIO).",
          "Power architecture: DC-005-2.0 barrel jack (2.0 mm, 3 A) + AMS1117-3.3.",
          "Application pin mapping: I2C on IO21/IO22, Serial2 on IO16/IO17, relay on IO4, ALERT on IO18.",
          "BOM standardized on Yageo RC thick-film resistors, JST XH connectors (with local alternates), and parts suitable for Kerala/Indian assembly.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Cleaned 18-line fab-ready BOM with mandatory columns for LionCircuits / PCB Power.",
          "Complete programming guide covering donor-DevKit UART method, download-mode sequence, and required firmware adjustments.",
          "2-layer layout optimized for local fab cost and assembly constraints.",
        ],
      },
    ],
    outcome:
      "Production-oriented hardware design that balances industrial BMS monitoring, reliable ESP32 connectivity, and practical Indian manufacturing realities — ready for local fabrication and integration into IoT/edge monitoring systems.",
  },
  {
    slug: "solar-bms-iot-firmware",
    title: "Solar BMS IoT — Firmware & Mini SCADA",
    subtitle: "React Native Control App · WebSocket Telemetry",
    summary: "React Native (Kotlin Origin) · Live WebSocket SCADA Link",
    pitch:
      "Handheld mini-SCADA control terminal bridging live BQ7693003 cell telemetry and relay actuation over a persistent WebSocket link.",
    body: "Companion mobile application built in React Native (initially prototyped in Kotlin) that connects directly to the Solar BMS Smart IoT Tracker over WebSockets. Designed as a pocket-sized SCADA interface, it streams live pack telemetry and dispatches deterministic control commands without cloud round-trip overhead.",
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
        caption: "Application identity & brand mark",
      },
    ],
    sections: [
      {
        heading: "Architecture & Engineering",
        items: [
          "Started in native Kotlin and transitioned to React Native to deliver a unified cross-platform field tool with rapid UI iteration.",
          "Maintains a persistent WebSocket connection directly to the ESP32-WROOM-32E-N4 BMS node for sub-second telemetry updates.",
          "Exposes live cell/pack monitoring alongside bidirectional control triggers (such as IO4 relay actuation) in a mini-SCADA layout.",
          "Built for local edge operation so technicians can commission, monitor, and intervene on battery packs directly on site.",
        ],
      },
      {
        heading: "Deliverables",
        items: [
          "Cross-platform React Native SCADA client with real-time WebSocket state synchronization.",
          "Telemetry & command framing aligned with the ESP32 BMS firmware protocol.",
          "Field-ready beta interface and dedicated application branding.",
        ],
      },
    ],
    outcome:
      "Completes the vertical hardware-to-software loop for the Solar BMS platform, turning raw I2C battery front-end registers into an actionable, field-ready SCADA workflow.",
  },
  {
    slug: "industrial-dryer-controller",
    title: "Industrial Dryer Controller Board",
    subtitle: "Commercial Food Dryer — Hardware Architecture & PCB",
    summary: "ATmega328P-PU (DIP-28) · 230V AC Isolated · 100% Through-Hole",
    pitch:
      "Noise-hardened, 100% through-hole industrial controller built for multi-day continuous thermal operation and zero-desoldering field repair.",
    body: "Designed a rugged, service-friendly control electronics architecture for a commercial food dryer engineered for continuous multi-day operation and PID/hysteresis thermal and timer control. Rather than optimizing for consumer complexity or wireless overhead, the system prioritizes electrical noise immunity, mains isolation, and rapid in-field repairability.",
    tags: ["ATmega328P-PU", "230V AC Isolation", "Through-Hole", "EasyEDA 2-Layer"],
    placeholder: false,
    stage: "glb",
    mask: "#8a3d14",
    glbSrc: "/projects/dryer-controller.glb",
    sections: [
      {
        heading: "Key Engineering Highlights",
        items: [
          "100% Through-Hole & Socketed Serviceability: Built around a socketed ATmega328P-PU (DIP-28) running natively on a single 5V rail, allowing field technicians to swap core ICs without desoldering or managing dual-voltage regulators.",
          "Mains Protection & Isolated Power: Integrated a 230V AC input with a series glass fuse (FH1), a metal oxide varistor (RS), and a Hi-Link HLK-PM01 5V AC-DC module (PWR) with bulk and decoupling capacitors, paired with a physical high-voltage isolation boundary and milling cutout strategy.",
          "Noise-Hardened Actuator & UI Interfaces: Used low-side NPN transistor stages (Q1, Q2) with 1kΩ base drive and 10kΩ pull-downs to safely switch external optocoupled DC-AC Solid State Relays (H_Term, F_Term) without boot-time glitches, alongside hardware RC-debounced pushbutton inputs (H_BTN1–H_BTN4), dual display headers (H_Disp1, H_Disp2), dual sensor headers (H_Sens1, H_Sens2) with 4.7kΩ pull-ups, and a dedicated UART debug header (P1).",
          "Modular & Cost-Conscious Execution: Structured the system across dedicated controller, user-interface, and sensor probe assemblies to isolate sensing from chamber heat and panel controls, designed in EasyEDA for 2-layer fabrication with accessible domestic component sourcing and local assembly.",
        ],
      },
    ],
    outcome:
      "A field-serviceable industrial control platform that survives harsh thermal and mains environments while keeping fabrication, domestic sourcing, and technician maintenance straightforward.",
  },
  {
    slug: "exotic-innovations",
    title: "Exotic Innovations",
    subtitle: "Retainer — Surya Suresh",
    summary: "Ongoing R&D Retainer · Confidential Hardware",
    pitch:
      "Dedicated research and hardware development retainer supporting core product engineering at Exotic Innovations.",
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
    outcome:
      "Continuous hardware architecture, schematic capture, and prototype validation under strict NDA.",
  },
];
