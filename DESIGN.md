---
name: Nodewise
description: Field-meter hardware studio. Six stages occupy fixed digit slots on matte black; absence is drawn as ghost segments.
colors:
  paper: "#0A0A0A"
  ink: "#F3F3F3"
  led: "#FF3B30"
  amber: "#FFB400"
  scoreboard: "#00FF66"
  ghost: "#1A1A1A"
  muted: "#FFD4D0"
  chip-stroke: "#2A2A2A"
  well: "#141414"
  hero-fg: "#F4F5F6"
  marquee: "#000000"
  plate-mist: "#6A7076"
  plate-mid: "#3A3E44"
  plate-deep: "#2A2E33"
typography:
  display:
    fontFamily: "DSEG14 Classic, ui-monospace, monospace"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  meter-stage:
    fontFamily: "DSEG14 Classic, ui-monospace, monospace"
    fontSize: "clamp(1.15rem, 2.4vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.12em"
  plate:
    fontFamily: "Newsreader, Iowan Old Style, Palatino, serif"
    fontSize: "clamp(2.1rem, 5.2vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  plate-title:
    fontFamily: "Newsreader, Iowan Old Style, Palatino, serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1
  headline:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 8vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.8rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.011em"
  label:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
  caption:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
  legal:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.4
  micro:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.04em"
  lead:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.45
  slot-copy:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
  work-lead:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.8vw, 1.22rem)"
    fontWeight: 400
    lineHeight: 1.45
  folio-title:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.6rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  quote:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0"
  portrait: "0.35rem"
  menu: "0.4rem"
  person: "0.75rem"
  stage: "1.25rem"
  chip: "999px"
spacing:
  inset: "clamp(1rem, 4vw, 2.5rem)"
  header: "4rem"
  shell: "76rem"
  totem: "42rem"
  slot-gap: "0.9rem"
  stack-gap: "0.55rem"
components:
  nav-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.35rem 0.7rem"
    height: "2.1rem"
  nav-chip-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.amber}"
    rounded: "{rounded.chip}"
  nav-chip-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.scoreboard}"
    rounded: "{rounded.chip}"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.led}"
    typography: "{typography.body}"
    rounded: "{rounded.chip}"
    padding: "0 1.15rem"
    height: "2.75rem"
  text-link-hover:
    backgroundColor: "{colors.led}"
    textColor: "{colors.paper}"
    rounded: "{rounded.chip}"
  meter-slot:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.85rem"
  voice-housing:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.2rem"
  footer-mail:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 0.95rem"
    height: "2.6rem"
---

# Design System: Nodewise

## Overview

**Creative North Star: "Field-Meter Segments"**

Below the locked process plates, the studio is a field meter. Six engagement stages occupy fixed two-digit slots. Lit bars read LED red; unused bars stay in the housing as ghost segments. The site is an instrument face, not a consultancy deck and not a paper magazine.

The chrome is a meter bezel: matte black field, DSEG14 NODEWISE lockup, and capsule nav chips. After the tools strip, a pinned totem face holds the live two-digit counter. Scroll snaps `01` Define through `06` Hand off; the giant pair, DSEG14 stage name, and Fira record update together, and the hairline stack lights the current slot. Inner routes reuse the same housings and digits where a sequence is real (practice services, project index, workflow essay). They do not costume every heading as a readout.

Hero plates and the tools marquee are a locked island. They keep their own media, Newsreader plate titles, and marquee motion. Do not restyle that first viewport into the meter, and do not restore earlier lab-paper, cream-card, or pointer-glare systems.

**Key Characteristics:**

- Matte black field with LED red filament, amber hover/hold, and scoreboard-green current-only.
- CSS seven-segment digits with idle bars drawn at ghost; DSEG14 only on NODEWISE and DEFINE.
- Fira Sans for inner-page H1s, titles, quotes, and body.
- Hairline rectangular slots (radius 0) on the totem and the Surya reading.
- Capsule chips for header nav and mail/text links.
- Locked hero plates + tools marquee above the meter.

## Colors

A dark instrument palette: one lit filament, two signal lamps, and a near-black housing.

### Primary
- **LED Red**: Live segments, NODEWISE lockup, DEFINE, logo stroke, skip-link fill, text-link stroke, selection background, default focus ring. The meter is on when this color is on.

### Secondary
- **Instrument Amber**: Header/hero/footer focus ring, nav-chip hover (border, type, glow), reserved project hold copy, post dates. Intended hover lamp, not a second brand fill.

### Tertiary
- **Scoreboard Green**: Current nav chip only (`aria-current="page"`). Not a success badge, not body accent.

### Neutral
- **Matte Black**: Page, header, footer, and meter field. Theme color and selection text.
- **Ghost Housing**: Idle seven-segment bars, header/footer hairlines, totem and reading borders.
- **Chip Stroke**: Resting nav-chip outline, a step lighter than ghost so capsules read against the bezel.
- **Warm Readout**: Leads, notes, footer promo, legal, folio index rest, essay body. Soft red-paper on black, not grey caption.
- **Plate Ink**: Default type on the field.
- **Marquee Black**: Tools strip field (locked island).
- **Hero Foreground**: Type and crop marks on process plates (locked island).

### Named Rules
**The Lit-Instrument Rule.** LED red is the filament. Amber is hover, hold, and dates. Scoreboard green is only the current nav chip. Do not light a screen with all three at once.

**The Ghost Cell Rule.** Empty digit matter is drawn at ghost. Absence occupies the slot; it is never collapsed or replaced with a blank gap.

## Typography

**Display Font:** DSEG14 Classic (with ui-monospace)
**Body Font:** Fira Sans (with system-ui, sans-serif)
**Plate Font:** Newsreader (with Iowan Old Style, Palatino) — `.hero .sheet-title` only

**Character:** Fourteen-segment Latin is the lockup and the one stage name that can survive it (DEFINE). Everything a founder has to read at paragraph length is Fira Sans: slightly condensed, technical, not editorial serif.

### Hierarchy
- **Display** (400, 1.05rem, ghost `~` underlay): NODEWISE in the header and footer. Live and ghost layers stack in one grid cell, both LED red, ghost at 0.14 opacity.
- **Meter stage** (400, clamp 1.15–1.55rem, 0.12em, uppercase): DEFINE under the giant `01`. The only inner stage title set in DSEG14.
- **Plate** (600, clamp 2.5–4.4rem, 0.96 line-height): Hero sheet titles (PCB design, Custom enclosure design, Design for manufacture, Prototype development). Do not reuse on studio or inner routes.
- **Headline** (600, clamp 2.4–4.6rem): Inner-page and folio H1s — Practice, Projects, Blog, About, post titles — in Fira Sans.
- **Title** (600, ~1.05–1.9rem): Totem row names, service and post headings, folio copy.
- **Body** (400, 1.0625rem / 1.55, −0.011em): Default reading. Studio lead and page notes step up to ~1.12–1.22rem on muted. Quote body is Fira 1.08rem, not italic serif.
- **Label** (500, 0.78rem, 0.08em, uppercase): Header and footer nav. Dates use amber, 0.78rem, 0.08em, uppercase.

### Named Rules
**The Latin-Readable Rule.** DSEG14 is NODEWISE and DEFINE. Inner-page H1s and body are Fira Sans. Fourteen-segment ABOUT/BLOG was unreadable and is not the system.

**The Plate Exception Rule.** Newsreader exists only on `.hero .sheet-title`. A new headline on a non-hero surface is Fira.

## Layout

The first viewport is inherited: full-bleed 16:9-capped plates, then the tools marquee. Home then opens a centered Testimonials heading over a boxed Surya reading. The six-stage totem lives on `/workflow`.

The studio totem is a single column capped at 42rem inside a 76rem shell. It pins under the header for about 1.4 extra viewports (0.28svh per stage). Default is `01` Define with the studio sentence; each directional snap lights the next stage (`02` Architect through `06` Hand off) with that stage’s record, then releases into “Contact the studio”. Digit columns are 3.2rem. Inset is `clamp(1rem, 4vw, 2.5rem)`. Sticky header is 4rem (3.65rem below 760px). Desktop keeps chip nav with dropdowns. Phones keep a one-row lockup and open the page list in a left drawer. Reduced motion skips the pin and shows stack records in place.

Inner pages use the same shell: Fira H1, muted note, then hairline list rows (services, posts, about blocks) or a folio of media well + copy. Practice and projects attach row-size segment pairs to real sequences. About and Blog titles are type, not digits.

Below 900px the header chips hide and a Menu control opens the page sidebar. Totem, voice, and service rows stack. Safe-area inset feeds `--inset`.

### Named Rules
**The Totem Rule.** On `/workflow`: a pinned single-column meter. The giant pair is the live counter. Stage name is DSEG14. Copy is the studio sentence on `01` and the stage record on `02`–`06`. The six hairline slots stay on screen and light the current index. After Hand off, the pin releases into the contact chip. Do not return that block to a two-column consultancy grid.

**The Device Chrome Rule.** From 901px the header is lockup plus chip nav. Practice, Services, and About open dropdowns. Below 900px the chips hide; a Menu control opens a left page sidebar with the same nested links. Do not wrap chips under the wordmark or restore a bottom dock.

**The Desk Rule.** Below the locked plates, home is a centered Testimonials heading and a hairline box with a circular portrait. The quote is a statement with a byline, not a clickable card.

## Elevation & Depth

The meter is flat at rest. Depth is filament: a tight red glow on lit bars, a green or amber halo on live nav chips, a soft red bloom when the Surya housing is hovered. No ambient page shadow. The nav dropdown is the one structural lift (`0 18px 32px rgba(0, 0, 0, 0.55)`). Hero plate UI keeps its own blur and glass (locked island). Project board wells still tilt in 3D; that motion lives on `/projects`, not on the home meter.

### Shadow Vocabulary
- **Lit bar** (`box-shadow: 0 0 10px rgba(255, 59, 48, 0.45)`): CSS segment `is-on`. Kill under `prefers-reduced-motion`.
- **Chip current** (`0 0 18px rgba(0, 255, 102, 0.28)`): Nav `aria-current="page"`.
- **Chip hover** (`0 0 18px rgba(255, 180, 0, 0.28)`): Nav hover / focus-visible.
- **Reading hover** (`0 0 24px rgba(255, 59, 48, 0.18)`): Surya housing.
- **Menu lift** (`0 18px 32px rgba(0, 0, 0, 0.55)`): Header dropdown.

### Named Rules
**The Filament Rule.** Surfaces do not lift. Live parts glow. If a new control needs emphasis, light it; do not drop-shadow the page.

## Shapes

Two silhouettes, not one:

- **Slots** are hairline rectangles, 1px ghost, radius 0. Totem rows and the Testimonials box use this housing. The portrait inside the box is a 5.5rem circle.
- **Chips** are capsules (999px): header nav, text-link, footer mail, intro skip, and the hero play control.

Dropdowns use 0.4rem; About person rows use 0.75rem; project media wells still use 1.25rem from the folio island. Do not round the meter slots to match those.

Segment bars are clip-path hexagons (horizontal a/d/g, vertical b/c/e/f) inside a 1.15×1.92em cell (hero cells clamp ~3.4–6.4rem wide).

### Named Rules
**The Hairline Slot Rule.** Totem rows and the Surya reading are radius 0. Capsules are for chips and mail, not for stage housings.

## Components

### Buttons
There is no filled primary CTA. The repeating action is a ghost LED capsule.

- **Shape:** Capsule (999px), min-height 2.75rem, padding 0 1.15rem.
- **Text link:** Transparent fill, LED type and 45% LED border. Hover/focus fills LED and inverts type to matte black.
- **Footer mail:** Same capsule, plate-ink type, LED border; hover fills LED.
- **Crumb:** Not a capsule. Transparent, LED underline, no fill.
- **Skip to content:** Solid LED on matte black type. Hero play remains a glass circle; swipe arrows blend into the background with a soft radial scrim and no border.

### Chips
Header nav items are the bezel chips: uppercase Fira label, 1px chip-stroke, 999px, min-height 2.1rem. Hover intended amber (type, border, glow). Current is scoreboard green. Footer nav is the same type without the capsule. Dropdown items are sentence case, well hover, LED type.

### Cards / Containers
Not a card grid. The repeating container is a hairline slot.

- **Totem row:** Radius 0, 1px ghost, padding 0.7rem 0.85rem, 3.2rem digit column. Home stack lights `02`; `03`–`06` render as ghost eights.
- **Surya reading:** Radius 0, 1px ghost, grid of square portrait + quote. Hover/focus shifts the border to LED and adds the reading glow. Role line is LED. Links to `/projects`.
- **Service / post / about rows:** Hairline list, LED-tinted 22% borders, no fill. Practice row 1 lights its digits; later rows stay ghost.
- **Project well:** Existing rounded folio stage (1.25rem) for media; copy headings carry a row segment pair. Reserved lines use amber hold copy.

### Inputs / Fields
No public form. Contact is mailto on About. Do not invent a start-a-project field.

### Navigation
Sticky matte bezel, 1px ghost bottom edge. Lockup is the node mark (LED stroke) plus DSEG14 NODEWISE. Four chips: Practice (dropdown), Projects, Blog, About (dropdown). Mobile: four equal columns under the lockup. Current = green. Hover = amber.

### Segment pair (signature)
CSS seven-segment, not a font. Two digits, hero or row. Lit bars LED with filament glow. Idle bars ghost. Unlit values still occupy both cells; because dim and ghost share the housing color, `03`–`06` read as ghost eights. Use for the six stages, practice services, project index, and the workflow essay — sequences that exist. Do not stamp digits onto every inner heading.

### Meter word (signature)
DSEG14 live string over a `~` ghost of the same length. NODEWISE only in chrome.

## Do's and Don'ts

### Do:
- **Do** treat the hero plates and tools marquee as a locked island, including Newsreader on `.hero .sheet-title`.
- **Do** keep unused digit cells drawn as ghost eights at ghost housing.
- **Do** light the live totem index on the giant pair and on its stack slot; leave the other five stack digits as ghost eights.
- **Do** set NODEWISE and DEFINE in DSEG14; set every other page title in Fira Sans.
- **Do** house the totem rows and the Surya reading in radius-0 hairline rectangles.
- **Do** use scoreboard green only for the current nav chip, amber for hover/hold/date.
- **Do** leave contact on About as mailto; do not add a hard CTA.

### Don't:
- **Don't** restyle the locked plates or marquee into the meter, or restore lab-paper, cream voice cards, or pointer-glare systems.
- **Don't** build consultancy card grids or paper-editorial layouts below the marquee.
- **Don't** set About/Blog (or other long Latin titles) in DSEG14.
- **Don't** round meter slots or replace ghost cells with empty space.
- **Don't** use scoreboard green as a general accent.
- **Don't** promote leftover probe-blue hovers (`#1A43A8` still sitting on some inner-link `:hover` rules) into tokens; new work uses LED/amber.
- **Don't** invent clients, rates, metrics, or a start-a-project control.
