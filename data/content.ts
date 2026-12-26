export type Slide = {
  id: string;
  sheet: string;
  title: string;
  caption: string;
  /** Set to a public path such as "/process/enclosure.jpg" when the photograph exists. */
  image: string | null;
  /** Smoothly pan across a high-detail CAD/PCB plate instead of static cover cropping. */
  pan?: boolean;
  /** Optional motion plate, such as the PCB explode. */
  video: string | null;
  poster: string | null;
  imageAlt: string;
};

export const slides: Slide[] = [
  {
    id: "pcb",
    sheet: "01",
    title: "PCB design",
    caption:
      "Schematic capture and multi-layer circuit board layout engineered for signal integrity, thermal reliability, and clean assembly.",
    image: null,
    video: "/process/pcb.mp4",
    poster: "/process/pcb-poster.jpg",
    imageAlt: "Green circuit board on a black studio field, through-hole parts seating and lifting off.",
  },
  {
    id: "enclosure",
    sheet: "02",
    title: "Enclosure design",
    caption:
      "Custom mechanical housings engineered around your electronics, with exact mounting, connector cutouts, and thermal clearances.",
    image: null,
    video: "/process/enclosure.mp4",
    poster: "/process/enclosure-poster.jpg",
    imageAlt:
      "Blue circuit board assembling into a two-part white enclosure with fasteners on a black studio field.",
  },
  {
    id: "dfm",
    sheet: "03",
    title: "Design for manufacture",
    caption:
      "Complete Gerber files, BOM, pick-and-place data, and tolerance checks so any contract manufacturer can build it without guesswork.",
    image: "/process/dfm.webp",
    pan: true,
    video: null,
    poster: null,
    imageAlt:
      "Red and blue two-layer PCB layout showing traces, clearances, an antenna keep-out crosshatch, and silkscreen markings.",
  },
  {
    id: "prototype",
    sheet: "04",
    title: "Prototype development",
    caption:
      "First-article boards assembled, powered up, and validated on the bench to catch hardware issues before volume production.",
    image: null,
    video: "/process/prototype.mp4",
    poster: "/process/prototype-poster.jpg",
    imageAlt:
      "Automated pick-and-place machine populating surface-mount components onto a black PCB panel from tape feeders.",
  },
];

export type Stage = {
  sheet: string;
  title: string;
  record: string;
  essay: string[];
};

export const stages: Stage[] = [
  {
    sheet: "01",
    title: "Define",
    record: "Requirements and constraints",
    essay: [
      "The unit is named as a set of requirements and constraints: what it must do, for whom, under what conditions, and what it must survive. Each requirement is written so a later change can be traced.",
      "Power, heat, size, and cost are set as budgets. A design that closes the electrical brief but ignores heat or the enclosure fails here, before a schematic exists.",
    ],
  },
  {
    sheet: "02",
    title: "Architect",
    record: "Block diagram and interfaces",
    essay: [
      "The product is split into blocks (power, computation, sensing, interface, communication, actuation) and the interfaces between them are named. Each block has a responsibility and a way to exchange power and data.",
      "The architecture is locked so schematic and layout proceed from a stable baseline. An unbuildable concept is cheaper to stop here than after a board has been cut.",
    ],
  },
  {
    sheet: "03",
    title: "Prove",
    record: "Schematic and assumptions",
    essay: [
      "The schematic records values, interfaces, and the assumptions beside them. Power is drawn first, because every other block depends on it. Parts are chosen against the budgets and against whether they will still be available when the board is built.",
      "Critical values are computed from the requirement or the datasheet, then reviewed. The cheapest correction the product will receive is the one that never leaves the sheet.",
    ],
  },
  {
    sheet: "04",
    title: "Design the parts",
    record: "PCB layout and mechanical model",
    essay: [
      "The PCB is laid out for stackup, current, clearances, return paths, and the notes a fabricator uses to build the part. Placement respects heat, assembly, and the connectors that must meet the enclosure.",
      "The mechanical model is built around that board: housing, fasteners, and fit. Design-for-manufacture sits with the layout so the first panel is not the first time the shop sees the design.",
    ],
  },
  {
    sheet: "05",
    title: "Manufacture",
    record: "Fabrication notes and bill of materials",
    essay: [
      "Fabrication notes and the bill of materials travel with the files. The first boards are brought up from the rails outward, so an assembly fault is separated from a design fault before firmware is in the picture.",
      "The production intent is the same as the prototype intent: the next unit should be buildable the same way.",
    ],
  },
  {
    sheet: "06",
    title: "Hand off",
    record: "Test procedure and production package",
    essay: [
      "Firmware, when the electronics depend on it, is written to the pin map and recorded against the hardware revision. A test procedure walks the original requirements on the real unit.",
      "The production package leaves with the client. Revisions continue the released design. Support is scoped with the engagement.",
    ],
  },
];

export type ToolItem = {
  name: string;
  src: string;
  fit: string;
};

export const tools: ToolItem[] = [
  { name: "Arduino IDE", src: "/tools/arduino.webp", fit: "mark" },
  { name: "PlatformIO", src: "/tools/platformio.webp", fit: "mark" },
  { name: "MATLAB", src: "/tools/matlab.webp", fit: "mark" },
  { name: "LTspice", src: "/tools/ltspice.webp", fit: "mark" },
  { name: "FreeRTOS", src: "/tools/freertos.webp", fit: "word" },
  { name: "ROS", src: "/tools/ros.webp", fit: "word" },
  { name: "Espressif", src: "/tools/espressif-light.svg", fit: "word" },
];

export const studioLead =
  "Custom hardware engineered from prototype to production, so any manufacturer can build every unit the same way.";

export const projectPointer = {
  href: "/projects",
  label: "Exotic Innovations: Surya Suresh",
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  href: string;
  portrait: string | null;
  portraitAlt: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Nodewise has been on retainer with me while Exotic Innovations came together. They took on a big share of the research and development, and that is the part of the company I stopped worrying about.",
    name: "Surya Suresh",
    role: "Exotic Innovations",
    href: "/projects",
    portrait: "/people/surya-suresh.jpg",
    portraitAlt: "Portrait of Surya Suresh",
    initials: "SS",
  },
  {
    quote:
      "We were quoted two weeks, and Nodewise finished everything in half the time. Along with the fast delivery, their quality and service were far better than others we worked with, and the hospitality was great throughout.",
    name: "Bijudedi",
    role: "Inexpert Uniforms",
    href: "/contact",
    portrait: "/people/bijudedi.jpg",
    portraitAlt: "Portrait of Bijudedi",
    initials: "B",
  },
];

export type ServiceOverviewItem = {
  id: string;
  title: string;
  detail: string;
  image: string;
  imageAlt: string;
  href: string;
};

export const services: ServiceOverviewItem[] = [
  {
    id: "circuit-research",
    title: "Circuit research",
    detail: "Component selection, architecture trade-offs, and electrical validation before layout begins.",
    image: "/capabilities/circuit-research.jpg",
    imageAlt: "Microcontroller IC, precision SMD components, and oscilloscope probe for circuit research",
    href: "/services#product-testing",
  },
  {
    id: "schematic-design",
    title: "Schematic design",
    detail: "Complete circuit schematics with verified part values, power budgets, and clear interface documentation.",
    image: "/capabilities/schematic-design.jpg",
    imageAlt: "Clean electronic schematic diagram with IC pinouts and routing traces",
    href: "/services#schematic-development",
  },
  {
    id: "pcb-design",
    title: "PCB design",
    detail: "Multi-layer board layout optimized for signal integrity, thermal performance, and clean fabrication.",
    image: "/capabilities/pcb-design.jpg",
    imageAlt: "Isometric multi-layer printed circuit board with royal blue solder mask and copper planes",
    href: "/services#pcb-design",
  },
  {
    id: "enclosure-prototypes",
    title: "Enclosure prototypes",
    detail: "3D-printed and CNC-ready enclosures designed for exact PCB fit, fasteners, and real-world durability.",
    image: "/capabilities/enclosure-prototypes.jpg",
    imageAlt: "Exploded two-part machined hardware enclosure prototype with fasteners",
    href: "/services#end-to-end-product-design",
  },
  {
    id: "firmware",
    title: "Firmware",
    detail: "Embedded software written for your exact hardware pinout, peripherals, and production test needs.",
    image: "/capabilities/firmware.jpg",
    imageAlt: "Microcontroller chip with glowing royal-blue and cyan data lines",
    href: "/services#firmware-development",
  },
];

export const practiceLead = "From initial circuit research to a complete, factory-ready production package.";

export const offeringsLead =
  "We take your hardware product from early concept through every engineering file a manufacturer needs to build it at scale.";

export type OfferingItem = {
  id: string;
  title: string;
  detail: string;
  image: string;
  imageAlt: string;
  elaborated: string;
  deliverables: string[];
};

export const offerings: OfferingItem[] = [
  {
    id: "pcb-design",
    title: "PCB design",
    detail: "Multi-layer board layout, stackup, and fabrication files ready for assembly.",
    image: "/capabilities/pcb-design.jpg",
    imageAlt: "Multi-layer PCB layout and routed copper traces",
    elaborated:
      "Controlled-impedance multi-layer layouts, high-voltage isolation boundaries, thermal copper pours, and clean component placement built around your target fab house tolerances (JLCPCB, LionCircuits, PCB Power, or European/US fabs).",
    deliverables: [
      "2-layer to 8+ layer PCB layout with DRC clearance verification",
      "Gerber X2 / ODB++ fabrication files and drill maps",
      "Pick-and-place (CPL) and assembly drawings",
      "Cleaned BOM with domestic and global alternate parts",
    ],
  },
  {
    id: "schematic-development",
    title: "Schematic development",
    detail: "Verified circuit schematics, component selection, and power architecture.",
    image: "/capabilities/schematic-design.jpg",
    imageAlt: "Circuit schematic engineering and component selection",
    elaborated:
      "Full electrical architecture from block diagram to production schematic. Every power rail, analog front-end, protection stage, and bus pull-up is sized for real component tolerances, availability, and thermal margins.",
    deliverables: [
      "Hierarchical, ERC-verified circuit schematics",
      "Power budget, regulator sizing, and protection circuits",
      "Component sourcing and lifecycle verification",
      "Netlists and pinout documentation for firmware teams",
    ],
  },
  {
    id: "end-to-end-product-design",
    title: "End to end product design",
    detail: "Complete hardware development from initial circuit concept to a factory-ready product.",
    image: "/capabilities/enclosure-prototypes.jpg",
    imageAlt: "Custom hardware enclosure and assembled product prototype",
    elaborated:
      "Single-team ownership from early proof-of-concept through schematic capture, PCB layout, custom 3D-printable or injection-mold-ready enclosures, embedded firmware, and pilot assembly handoff.",
    deliverables: [
      "Complete electrical + mechanical CAD package (STEP / STL)",
      "Working bench prototypes and enclosure fit validation",
      "Embedded firmware and bring-up software",
      "Factory-ready manufacturing and assembly documentation",
    ],
  },
  {
    id: "product-testing",
    title: "Product testing",
    detail: "Bench validation, power-on bring-up, and functional test procedures against your requirements.",
    image: "/capabilities/circuit-research.jpg",
    imageAlt: "Oscilloscope probe and bench hardware validation setup",
    elaborated:
      "Structured power-on bring-up, rail ripple and thermal profiling, communication bus verification, and repeatable production test fixtures so every assembled unit is checked before shipping.",
    deliverables: [
      "Initial board bring-up and rail/thermal test report",
      "Protocol, sensor, and load stress verification",
      "Bug diagnosis and hardware revision patch notes",
      "Repeatable pass/fail test procedure for assembly lines",
    ],
  },
  {
    id: "firmware-development",
    title: "Firmware development",
    detail: "Reliable embedded firmware tailored to your microcontroller, sensors, and interfaces.",
    image: "/capabilities/firmware.jpg",
    imageAlt: "Embedded microcontroller firmware development and debugging",
    elaborated:
      "Bare-metal C/C++, FreeRTOS, ESP-IDF, STM32, and AVR firmware engineered for deterministic timing, low-power sleep budgets, field OTA updates, and local/cloud telemetry over UART, I2C, SPI, BLE, Wi-Fi, or WebSockets.",
    deliverables: [
      "Production microcontroller firmware and driver layer",
      "Board bring-up utilities and hardware self-tests",
      "Telemetry, WebSocket, or BLE/MQTT control interfaces",
      "Flashing guide and maintainable source repository",
    ],
  },
  {
    id: "nda",
    title: "NDA",
    detail: "Strict confidentiality from day one. All projects and IP can be protected under a mutual NDA.",
    image: "/capabilities/nda.jpg",
    imageAlt: "Confidential hardware documentation and sealed prototype under NDA",
    elaborated:
      "We work under mutual non-disclosure agreements from the very first call. Your schematics, BOMs, firmware repositories, and unreleased product roadmaps stay strictly confidential and remain 100% your intellectual property.",
    deliverables: [
      "Mutual NDA executed prior to sharing technical files",
      "Isolated project repositories and restricted asset handling",
      "Full IP and source-file ownership upon handover",
      "Option to keep client name and hardware unpublished",
    ],
  },
];

export type PracticeFact = {
  title: string;
  detail: string;
};

export const practiceFacts: PracticeFact[] = [
  {
    title: "Revisions",
    detail:
      "Depends on the project scope. Each revision continues the released design package, with schematic, layout, and BOM updates tracked against the hardware baseline.",
  },
  {
    title: "Support",
    detail:
      "24/7 urgent availability for critical production or field issues, with standard enquiry and engineering support during IST work hours (Mon–Sat, 9:30 AM – 6:30 PM IST).",
  },
  {
    title: "Pricing",
    detail:
      "Scoped to the engineering effort, research depth, and deliverables each unit requires, with no flat or published rate card. Quotes are shared clearly after reviewing your requirements.",
  },
];

export const projectFacts = [
  { title: "Work", detail: "Research and development for Exotic Innovations." },
  { title: "Retainer", detail: "Surya Suresh keeps the studio on retainer." },
  { title: "Record", detail: "The products stay unpublished." },
];

export const projectLater =
  "Further records are added when the work can be described in public.";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What does Nodewise engineer?",
    answer:
      "We engineer custom hardware end to end, covering circuit research, schematic capture, multi-layer PCB layout, enclosure design, embedded firmware, and manufacturing handoff packages.",
  },
  {
    question: "Do you handle prototype fabrication and manufacturing?",
    answer:
      "We engineer the hardware and can coordinate prototype builds and board bring-up, or hand off a complete production package (fabrication notes, Gerbers, BOM, CAD, and test procedures) directly to your manufacturer.",
  },
  {
    question: "Who owns the IP and design files?",
    answer:
      "IP and design file ownership depend on the engagement and NDA terms. Unpublished client work stays unpublished, and projects can be held under NDA from the start.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Pricing is scoped to the engineering effort, research depth, and deliverables each unit requires; we do not use a flat published rate card. A clear quote is shared after reviewing your requirements.",
  },
  {
    question: "How are revisions handled?",
    answer:
      "Revisions depend on the project scope. Each revision continues the released design package, with schematic, layout, and BOM updates tracked against the hardware baseline.",
  },
  {
    question: "What support and availability do you offer?",
    answer:
      "We offer 24/7 urgent availability for critical production or field issues, with standard enquiry and engineering support during IST work hours (Mon–Sat, 9:30 AM – 6:30 PM IST).",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work with clients globally, and on-site support is available locally when needed.",
  },
  {
    question: "How do we start a project?",
    answer:
      "Submit your requirements through the Contact page by selecting the services you need or specifying custom requirements, or write directly to contact@nodewise.cc.",
  },
];
