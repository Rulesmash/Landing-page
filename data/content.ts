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
      "The circuit becomes a board: stackup, copper, and a revision a fabricator can build.",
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
      "A housing designed around the electronics — fit, fasteners, and the envelope the board occupies.",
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
      "Keep-outs, clearances, and fabrication notes prepared so the shop can build the part as drawn.",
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
      "First units assembled and brought up, then revised so the next build follows the same design.",
    image: null,
    video: "/process/prototype.mp4",
    poster: "/process/prototype-poster.jpg",
    imageAlt:
      "Automated pick-and-place machine populating surface-mount components onto a black PCB panel from tape feeders.",
  },
];

export const stages = [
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
      "The product is split into blocks — power, computation, sensing, interface, communication, actuation — and the interfaces between them are named. Each block has a responsibility and a way to exchange power and data.",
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

export const tools = [
  { name: "Arduino IDE", src: "/tools/arduino.webp", fit: "mark" },
  { name: "PlatformIO", src: "/tools/platformio.webp", fit: "mark" },
  { name: "MATLAB", src: "/tools/matlab.webp", fit: "mark" },
  { name: "LTspice", src: "/tools/ltspice.webp", fit: "mark" },
  { name: "FreeRTOS", src: "/tools/freertos.webp", fit: "word" },
  { name: "ROS", src: "/tools/ros.webp", fit: "word" },
  { name: "Espressif", src: "/tools/espressif-light.svg", fit: "word" },
];

export const studioLead =
  "Custom hardware, engineered so a manufacturer can build the next unit the same way.";

export const projectPointer = {
  href: "/projects",
  label: "Exotic Innovations — Surya Suresh",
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

export const services = [
  {
    title: "Circuit research",
    detail: "Topology, parts, and what the circuit must survive.",
  },
  {
    title: "Schematic design",
    detail: "Values, interfaces, and the assumptions beside them.",
  },
  {
    title: "PCB design",
    detail: "Stackup, clearances, and the revision sent to fabrication.",
  },
  {
    title: "Enclosure prototypes",
    detail: "Housing, fasteners, and the fit around the board.",
  },
  {
    title: "Firmware",
    detail: "Written to the pin map of the board it ships with.",
  },
];

export const practiceLead = "From the circuit to a package a manufacturer can build.";

export const offeringsLead =
  "The studio takes a custom unit through the work a manufacturer needs to build the next one the same way.";

export const offerings = [
  {
    id: "pcb-design",
    title: "PCB design",
    detail: "Stackup, clearances, and the revision sent to fabrication.",
  },
  {
    id: "schematic-development",
    title: "Schematic development",
    detail: "Values, interfaces, and the assumptions beside them.",
  },
  {
    id: "end-to-end-product-design",
    title: "End to end product design",
    detail: "The unit is taken from the circuit to a package a manufacturer can build.",
  },
  {
    id: "product-testing",
    title: "Product testing",
    detail: "A test procedure walks the original requirements on the real unit.",
  },
  {
    id: "firmware-development",
    title: "Firmware development",
    detail: "Written to the pin map of the board it ships with.",
  },
  {
    id: "nda",
    title: "NDA",
    detail: "Unpublished work stays unpublished. Engagements can be held under NDA.",
  },
];

export const practiceFacts = [
  { title: "Revisions", detail: "Continue the released design" },
  { title: "Support", detail: "Scoped with the engagement" },
  { title: "Price", detail: "Effort and research. No published rate" },
];

export const projectFacts = [
  { title: "Work", detail: "Research and development for Exotic Innovations." },
  { title: "Retainer", detail: "Surya Suresh keeps the studio on retainer." },
  { title: "Record", detail: "The products stay unpublished." },
];

export const projectLater =
  "Further records are added when the work can be described in public.";
