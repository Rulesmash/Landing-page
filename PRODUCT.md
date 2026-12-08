# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitor is a founder with a device idea or prototype who needs a studio to take it from circuit to a package a manufacturer can build.

Also served: an engineering lead evaluating process and DFM rigor, and a product team looking for retainer R&amp;D. Write as if the founder is the first reader.

## Product Purpose

Nodewise is a hardware studio. It engineers custom hardware so a manufacturer can build the next unit the same way.

The public site exists to make the studio intelligible: what the work is, how an engagement runs, and who has used it, with an inquiry path on `/contact`.

## Positioning

The studio does not sell a board, a firmware drop, or a published rate. It takes a custom unit through a six-stage sequence so the next one can be built the same way: Define, Architect, Prove, Design the parts, Manufacture, Hand off.

Work covers circuit research, schematic design, PCB design, enclosure prototypes, and firmware written to the pin map of the board it ships with.

## Operating Context

Public site: https://nodewise.cc. Contact: contact@nodewise.cc.

Routes: `/` (hero, tools marquee, client reading), `/workflow` (six-stage totem), `/practice`, `/services`, `/projects`, `/blog`, `/blog/[slug]`, `/about`, `/contact` (FormSubmit inquiry form).

The team is led by founders Induchoodan V S (CTO and Software Lead) and Aalif Mohammad R S (CEO and Hardware Lead), with LinkedIn on About.

Practice facts: revisions continue the released design; support is scoped with the engagement; price follows effort and research, with no published rate.

Stack in this repo: Next.js App Router, React 19, TypeScript, static public copy in `data/`.

## Capabilities and Constraints

- Do not invent clients, testimonials, prices, rates, metrics, case-study outcomes, or unpublished product details.
- Do not name ESP32, a chip, custom Wi-Fi firmware, or other NDA-bound work in public copy.
- Exotic Innovations products stay unpublished. Public copy may say Surya Suresh keeps the studio on retainer and that Nodewise holds a major research and development role there.
- Rail monitor, Sealed node, and Line fixture are reserved catalog entries, labeled Reserved, not released work.
- Direct inquiry form on `/contact` connected to FormSubmit (`contact@nodewise.cc`), offering options linked to provided services plus custom requirements. Direct `mailto:` remains on `/about`, `/contact`, and the footer.
- Hero plates (media for PCB design, custom enclosure design, design for manufacture, and prototype development) and the tools marquee stay intact as shipped. Every other surface may be redesigned. Public wording on those plates may be tightened; the film and stills stay.
- Public wording may be tightened for clarity. Facts stay the same.

## Brand Commitments

Name: Nodewise.

Voice: professional, specific, slightly human. Drop mundane flattened wording. Testimonials stay in a more human, slightly informal voice.

Binding visual constraint from this redesign: keep the existing hero and tools marquee. Do not restore rejected landing variants, the old visual system, or a voice-card pointer glare.

Rejected and retired: four earlier design variants; a solid caption bar; a left-aligned catalog; public naming of custom Wi-Fi firmware; a custom folio cursor and horizontal project swipe.

## Evidence on Hand

- Hero process media in `public/process/` (PCB, enclosure, prototype video; DFM still).
- Tools strip: Arduino IDE, PlatformIO, MATLAB, LTspice, FreeRTOS, ROS, Espressif. Color and white pairs in `public/tools/`.
- Client voices: Surya Suresh, Exotic Innovations (portrait `public/people/surya-suresh.jpg`), and Bijudedi, Founder, Inexpert Uniforms. Quotes in `data/content.ts`.
- One published blog note: Engineering workflow (`/blog/engineering-workflow`), body from the six stages.
- Projects catalog: Exotic Innovations (real, unpublished products) plus three reserved placeholders.
- No other press, case studies, or testimonials. Do not fabricate them.

## Product Principles

- Manufacture is the proof: the next unit must be buildable the same way.
- Specifics over claims: show process, stages, and named work; invent nothing.
- The founder is the first reader; technical buyers and retainer clients still have to find themselves.
- Privacy is a product fact: unpublished hardware stays unpublished.
- The site explains; it does not sell a rate or a start button.
