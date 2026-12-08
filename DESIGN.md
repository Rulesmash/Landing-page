---
name: Nodewise
description: Warm-stone hardware studio. Six stages occupy fixed digit slots on #F0EFEC warm grey; absence is drawn as ghost segments.
colors:
  paper: "#F0EFEC"
  surface: "#F7F6F3"
  well: "#E6E4DF"
  input-bg: "#FFFFFF"
  ink: "#17191E"
  muted: "#4B525D"
  subtle: "#626975"
  led: "#C62820"
  led-hero: "#FF4D42"
  led-soft: "rgba(198, 40, 32, 0.16)"
  error-bg: "#FDF2F2"
  error-border: "rgba(198, 40, 32, 0.38)"
  error-ink: "#8F1D17"
  amber: "#9A5B00"
  ghost: "#DEDCD7"
  line: "rgba(34, 42, 54, 0.14)"
  border-strong: "rgba(34, 42, 54, 0.25)"
  hero-bg: "#181A1F"
  hero-fg: "#F4F5F6"
  marquee: "#E6E4DF"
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
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.06em"
  caption:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
  menu-item:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.9rem"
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
  mobile-label:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.06em"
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
  monogram:
    fontFamily: "Fira Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  none: "0"
  check: "0.15rem"
  control: "0.25rem"
  menu: "0.35rem"
  board: "0.75rem"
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
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0"
    height: "2.5rem"
  nav-link-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  nav-link-current:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.75rem"
  text-link-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
  text-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
  meter-slot:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.85rem"
  voice-housing:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "2rem 1.75rem 1.75rem"
  footer-mail:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 0.95rem"
    height: "2.6rem"
---

# Design System: Nodewise

## Overview

**Creative North Star: "Warm-Stone Instrument Studio"**

Below the dark hero showcase plates, the studio sits on a warm stone light-grey field (`#F0EFEC`) with deep charcoal ink (`#17191E`), muted slate hairlines, and deep signal crimson (`#C62820`) indicators. Six engagement stages occupy fixed two-digit slots on `/workflow`. Lit bars read signal crimson; unused bars sit in the housing as ghost stone segments.

The chrome is a minimal borderless light header: warm stone field, DSEG14 NODEWISE lockup, and flat uppercase links with bottom-rule hover/current indicators (Practice, Services, Projects, Blog, About, Contact). Practice, Services, and About open light elevated dropdown menus. Phones keep a one-row lockup and open a left Menu drawer. Below the hero, the tools marquee sits on a soft warm-stone strip (`#E6E4DF`) with grayscale-to-color logos. Home leads into centered Testimonials and actions to `/contact` and `/workflow`. Inner routes (`/practice`, `/services`, `/projects`, `/blog`, `/about`, `/contact`) share the same light-stone palette, slate rules, and structured `0.25rem` controls.

**Key Characteristics:**

- Warm stone `#F0EFEC` field, `#F7F6F3` elevated cards/panels, `#E6E4DF` marquee and footer bands, `#17191E` ink, `#4B525D` muted slate text.
- Signal crimson `#C62820` for lit seven-segment digits, NODEWISE lockup, active bottom-rule, and primary accents; deep bronze `#9A5B00` for blog dates and reserved hold copy.
- Borderless flat header navigation links without pill bubbles; structured `0.25rem` controls.
- Dedicated `/contact` inquiry form connected to FormSubmit (`contact@nodewise.cc`), linked to all six provided services plus a custom requirements option.
- Dark hero media showcase with blended `.swipe` navigation controls.

## Colors

A warm stone instrument palette: light grey ground, deep charcoal ink, muted slate hairlines, and high-contrast crimson and bronze signals.

### Primary
- **Signal Crimson (`#C62820`)**: Live segments, NODEWISE lockup, DEFINE, logo stroke, active nav underline, primary CTA hover fill, form selection accent.

### Secondary
- **Deep Bronze (`#9A5B00`)**: Reserved project hold copy and blog post dates (≥4.5:1 contrast on `#F0EFEC`).

### Neutral
- **Warm Stone (`#F0EFEC`)**: Primary page, header, intro backdrop, and mobile drawer field.
- **Elevated Stone (`#F7F6F3`)**: Testimonials box, contact panel, dropdown menu, person rows, footer mail button.
- **Stone Well (`#E6E4DF`)**: Tools marquee band, footer band, dropdown hover fill.
- **Deep Ink (`#17191E`)**: Headings, body copy, primary button fill, border hover accent.
- **Muted Slate (`#4B525D`)**: Leads, notes, descriptions, nav links at rest, legal text.
- **Ghost Stone (`#DEDCD7`)**: Idle seven-segment bars.
- **Hairline Slate (`rgba(34, 42, 54, 0.14)`)**: Section rules, header/footer borders, card borders.
- **Hero Stage (`#181A1F`) / Hero Foreground (`#F4F5F6`)**: Dark showcase framing for process media plates.

### Named Rules
**The Ghost Cell Rule.** Empty digit matter is drawn at ghost stone (`#DEDCD7`). Absence occupies the slot; it is never collapsed or replaced with a blank gap.

## Typography

**Display Font:** DSEG14 Classic (with ui-monospace)
**Body Font:** Fira Sans (with system-ui, sans-serif)
**Plate Font:** Newsreader (with Iowan Old Style, Palatino) — `.hero .sheet-title` only

**Character:** Fourteen-segment Latin is the lockup and the one stage name that can survive it (DEFINE). Everything a founder has to read at paragraph length is Fira Sans: slightly condensed, technical, not editorial serif.

### Hierarchy
- **Display** (400, 1.05rem, ghost `~` underlay): NODEWISE in the header and footer. Live and ghost layers stack in one grid cell, both signal crimson, ghost at 0.14 opacity.
- **Meter stage** (400, clamp 1.15–1.55rem, 0.12em, uppercase): DEFINE under the giant `01`. The only inner stage title set in DSEG14.
- **Plate** (600, clamp 2.5–4.4rem, 0.96 line-height): Hero sheet titles (PCB design, Custom enclosure design, Design for manufacture, Prototype development). Do not reuse on studio or inner routes.
- **Headline** (600, clamp 2.4–4.6rem): Inner-page and folio H1s — Practice, Services, Projects, Blog, About, Contact, post titles — in Fira Sans.
- **Title** (600, ~1.05–1.9rem): Totem row names, service and post headings, folio copy.
- **Body** (400, 1.0625rem / 1.55, −0.011em): Default reading. Studio lead and page notes step up to ~1.12–1.22rem on muted. Quote body is Fira 1.08rem, not italic serif.
- **Label** (500, 0.8rem, 0.06em, uppercase): Header and footer nav. Dates use deep bronze, 0.78rem, 0.08em, uppercase.

### Named Rules
**The Latin-Readable Rule.** DSEG14 is NODEWISE and DEFINE. Inner-page H1s and body are Fira Sans.

**The Plate Exception Rule.** Newsreader exists only on `.hero .sheet-title`. A new headline on a non-hero surface is Fira.

## Layout

The first viewport keeps full-bleed 16:9-capped hero plates, then a light warm-stone tools marquee (`#E6E4DF`). Home opens a centered Testimonials heading over an elevated Surya reading box and actions to `/contact` and `/workflow`. The six-stage totem lives on `/workflow`.

The studio totem is a single column capped at 42rem inside a 76rem shell. It pins under the header for about 1.4 extra viewports (0.28svh per stage). Default is `01` Define with the studio sentence; each directional snap lights the next stage (`02` Architect through `06` Hand off) with that stage’s record, then releases into “Contact the studio” linking to `/contact`. Digit columns are 3.2rem. Inset is `clamp(1rem, 4vw, 2.5rem)`. Sticky header is 4rem (3.65rem below 760px). Desktop keeps flat borderless links with dropdowns plus Contact. Phones keep a one-row lockup and open the page list in a left drawer. Reduced motion skips the pin and shows stack records in place.

Inner pages use the same shell: Fira H1, muted note, then hairline list rows (services, posts, about blocks), the FormSubmit inquiry layout on `/contact`, or a folio of media well + copy. Practice and projects attach row-size segment pairs to real sequences. About and Blog titles are type, not digits.

Below 900px the header nav hides and a Menu control opens the page sidebar. Totem, voice, contact form, and service rows stack. Safe-area inset feeds `--inset`.

### Named Rules
**The Totem Rule.** On `/workflow`: a pinned single-column meter. The giant pair is the live counter. Stage name is DSEG14. Copy is the studio sentence on `01` and the stage record on `02`–`06`. The six hairline slots stay on screen and light the current index. After Hand off, the pin releases into the `/contact` CTA. Do not return that block to a two-column consultancy grid.

**The Device Chrome Rule.** From 901px the header is lockup plus flat borderless links (Practice, Services, Projects, Blog, About, Contact) with hover/focus bottom rules. Practice, Services, and About open dropdowns. Below 900px the links hide; a Menu control opens a left page drawer with the same nested links. Do not restore pill bubbles or a bottom dock.

**The Desk Rule.** Below the locked plates and marquee, home is a centered Testimonials heading, an elevated warm-stone hairline box with a circular portrait, and actions to `/contact` and `/workflow`.

## Elevation & Depth

The page rests flat on warm stone `#F0EFEC`. Structural separation comes from subtle stone tone shifts (`#F7F6F3`, `#E6E4DF`) and muted slate hairlines rather than drop shadows. Only floating navigation dropdowns carry a soft ambient lift (`0 12px 28px rgba(23, 25, 30, 0.09)`). Hero plate UI keeps its dark blur band. Project board wells stay dark `#181A1F` inside `1.25rem` frames.

## Shapes

- **Controls & Containers** use crisp `0.25rem` rounding (`0.35rem` for dropdown menus, `0.15rem` for checkbox indicators) with `0` radius on totem stack rows and `50%` on the testimonial portrait.
- **Hero Play Toggle** stays a circular glass control (`999px`); hero `.swipe` arrows blend seamlessly with no border or pill fill.

## Components

### Buttons
- **Primary (`text-link-primary`):** Solid `#17191E` fill, `#F7F6F3` type, `0.25rem` radius; hovers to `#C62820` crimson with `#FFFFFF` type.
- **Secondary (`text-link`):** Transparent fill, `#17191E` type, muted slate border, `0.25rem` radius; hovers to `#17191E` fill.
- **Footer mail:** `#F7F6F3` fill, `#17191E` type, muted slate border, `0.25rem` radius; hovers to `#17191E` fill.
- **Crumb:** Transparent, `#C62820` underline, no fill.
- **Skip to content:** Solid `#17191E` with `#F7F6F3` type. Hero play remains a glass circle; swipe arrows blend into the plate background with a soft radial scrim and no border.

### Navigation
Sticky warm-stone bar (`#F0EFEC`), `1px` slate bottom border. Lockup is the crimson node mark plus DSEG14 NODEWISE. Desktop links: Practice (dropdown), Services (dropdown), Projects, Blog, About (dropdown), Contact — flat uppercase links without bubble borders, animating a bottom rule on hover and `#C62820` underline on current route. Mobile: lockup plus rectangular `Menu` control opening a left drawer.

### Contact Form (`/contact`)
Two-column grid on desktop (`1.45fr / 0.85fr`), stacking below `900px`. FormSubmit target `https://formsubmit.co/contact@nodewise.cc` (progressive HTML POST + AJAX JSON submit with `_subject`, `_template`, and `_honey`). Includes Name, Email, optional Company/project, multi-select checkboxes for all six `offerings` plus full-width `Custom requirements` (revealing a dedicated required `Custom requirements` field when checked), and Project brief. Side column holds direct `mailto:` fallback and engagement notes.

### Segment pair (signature)
CSS seven-segment, not a font. Two digits, hero or row. Lit bars are `#C62820`. Idle bars are `#DEDCD7`. Unlit values still occupy both cells; because dim and ghost share `#DEDCD7`, `03`–`06` read as ghost eights. Use for the six stages, practice services, project index, and the workflow essay — sequences that exist. Do not stamp digits onto every inner heading.

### Meter word (signature)
DSEG14 live string over a `~` ghost of the same length. NODEWISE only in chrome.

## Do's and Don'ts

### Do:
- **Do** treat the hero plates as a dark showcase island with Newsreader on `.hero .sheet-title`, and keep `.swipe` arrows blended.
- **Do** keep unused digit cells drawn as ghost stone bars (`#DEDCD7`).
- **Do** light the live totem index on the giant pair and on its stack slot; leave the other five stack digits as ghost eights.
- **Do** set NODEWISE and DEFINE in DSEG14; set every other page title in Fira Sans.
- **Do** keep header links flat and borderless with bottom-rule hover/current indicators, including Contact (`/contact`).
- **Do** route inquiry CTAs to `/contact` (FormSubmit connected to `contact@nodewise.cc`).

### Don't:
- **Don't** restore pure-black page backgrounds or capsule bubble header nav links.
- **Don't** set About/Blog (or other long Latin titles) in DSEG14.
- **Don't** use low-contrast neon accents (`#00FF66`, `#FFB400`) on light warm-stone text.
- **Don't** invent clients, rates, or unpublished product details.
