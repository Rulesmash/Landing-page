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
    title: "PCB",
    caption:
      "Bare and assembled boards. Copper, soldermask, and the revision released to fabrication.",
    image: null,
    video: "/process/pcb.mp4",
    poster: "/process/pcb-poster.jpg",
    imageAlt: "Green circuit board on a black studio field, through-hole parts seating and lifting off.",
  },
  {
    id: "enclosure",
    sheet: "02",
    title: "Enclosure",
    caption:
      "The mechanical envelope. Fits, fasteners, and how the board sits inside the housing.",
    image: null,
    video: "/process/enclosure.mp4",
    poster: "/process/enclosure-poster.jpg",
    imageAlt:
      "Blue circuit board assembling into a two-part white enclosure with fasteners on a black studio field.",
  },
  {
    id: "dfm",
    sheet: "03",
    title: "DFM detail",
    caption:
      "Clearances, fiducials, keep-outs, and the notes a manufacturer uses to build the part.",
    image: "/process/dfm.webp",
    pan: true,
    video: null,
    poster: null,
    imageAlt:
      "Red and blue two-layer PCB layout showing traces, clearances, ESP32-WROOM antenna keep-out crosshatch, and silkscreen markings.",
  },
  {
    id: "prototype",
    sheet: "04",
    title: "Prototype",
    caption:
      "The built unit on the bench, and the revisions that followed bring-up.",
    image: null,
    video: "/process/prototype.mp4",
    poster: "/process/prototype-poster.jpg",
    imageAlt:
      "Automated pick-and-place machine populating surface-mount components onto a black PCB panel from tape feeders.",
  },
];

export const stages = [
  { sheet: "01", title: "Define", record: "Requirements and constraints" },
  { sheet: "02", title: "Architect", record: "Block diagram and interfaces" },
  { sheet: "03", title: "Prove", record: "Schematic and assumptions" },
  { sheet: "04", title: "Design the parts", record: "PCB layout and mechanical model" },
  { sheet: "05", title: "Manufacture", record: "Fabrication notes and bill of materials" },
  { sheet: "06", title: "Hand off", record: "Test procedure and production package" },
];

export const tools = [
  { name: "Arduino IDE", src: "/tools/arduino.webp", fit: "mark" },
  { name: "PlatformIO", src: "/tools/platformio.webp", fit: "mark" },
  { name: "MATLAB", src: "/tools/matlab.webp", fit: "mark" },
  { name: "LTspice", src: "/tools/ltspice.webp", fit: "mark" },
  { name: "FreeRTOS", src: "/tools/freertos.webp", fit: "word" },
  { name: "ROS", src: "/tools/ros.webp", fit: "word" },
  { name: "Espressif", src: "/tools/espressif.webp", fit: "word" },
];

/** Visible until a real email or phone is supplied. Not a link. */
export const CONTACT_LINE = "Contact — to be published";

export const studioLead =
  "Custom hardware, engineered so a manufacturer can build the next unit the same way.";

export const projectPointer = {
  href: "/projects",
  label: "ESP32 firmware — Surya",
};

export const footerLine =
  "The Nodewise hardware studio. Custom hardware engineered for manufacture.";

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
    detail: "Written to the pin map. The first engagement was an ESP32.",
  },
];

export const practiceLead = "From the circuit to a package a manufacturer can build.";

export const practiceFacts = [
  { title: "Revisions", detail: "Continue the released design" },
  { title: "Support", detail: "Scoped with the engagement" },
  { title: "Price", detail: "Effort and research. No published rate" },
];

export const projectFacts = [
  { title: "Work", detail: "Firmware for his work as a magician." },
  { title: "Handover", detail: "Written and delivered without meeting." },
  { title: "Account", detail: "Quality, delivery, and trust at a distance." },
];

export const projectLater =
  "Further records are added when the work can be described in public.";
