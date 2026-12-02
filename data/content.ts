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
  {
    sheet: "01",
    title: "Define",
    settled:
      "The environment, the interfaces that stay fixed, the conditions the product has to withstand, and the volume the design is for.",
    record: "The record is a written list of requirements and constraints.",
  },
  {
    sheet: "02",
    title: "Architect",
    settled:
      "How electronics, mechanisms, and firmware divide the job, and the signals and fits where they meet.",
    record: "The record is a block diagram and an interface list.",
  },
  {
    sheet: "03",
    title: "Prove",
    settled:
      "The circuits and calculations that have to hold before a board is ordered or a tool is cut.",
    record: "The record is the schematic, the simulation notes, and the assumptions behind them.",
  },
  {
    sheet: "04",
    title: "Design the parts",
    settled: "Board geometry, the enclosure, the fasteners, and the fit between them.",
    record: "The record is the PCB layout and the mechanical model.",
  },
  {
    sheet: "05",
    title: "Design for manufacture",
    settled:
      "How the parts are fabricated, assembled, and inspected, and which tolerances those processes can hold.",
    record: "The record is fabrication notes, the bill of materials, and the changes that make a repeat build possible.",
  },
  {
    sheet: "06",
    title: "Build and hand off",
    settled:
      "What the prototype did, what was revised, and what another engineer needs in order to build the next unit.",
    record: "The record is bring-up notes, a test procedure, and the production package.",
  },
];

export const deliverables = [
  {
    title: "Board fabrication and assembly data",
    detail: "Outputs a fabricator and an assembler can run for the released revision.",
  },
  {
    title: "Bill of materials",
    detail: "Manufacturer part numbers, quantities, and alternates where they were selected.",
  },
  {
    title: "Mechanical design",
    detail: "The model and drawings for the enclosure and the parts that mate to the board.",
  },
  {
    title: "Firmware",
    detail: "Source, a pin map, and the notes written during bring-up.",
  },
  {
    title: "Test procedure",
    detail: "What to measure on a prototype, and what a pass looks like.",
  },
  {
    title: "Manufacturing notes",
    detail: "Stackup, tolerances, process limits, and the DFM decisions behind them.",
  },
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
