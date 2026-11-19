---
name: Nodewise
description: A lab-sheet record. Square blocks, hairline rules, and one probe-blue accent.
colors:
  probe-blue: "#1a43a8"
  paper: "#e6e8ec"
  plate: "#d3d7df"
  ink: "#17191e"
  ink-soft: "#2a303a"
  hairline: "#c4c8d0"
  mark-violet: "#8C50FF"
  mark-blue: "#5078FF"
  mark-cyan: "#00C8FF"
  selection-text: "#f4f6f8"
  draw-field: "#000"
  draw-stroke: "#fff"
typography:
  display:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.9rem, 3.5vw, 3.2rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "clamp(2.05rem, 4vw, 3.35rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.28rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  wordmark:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
rounded:
  none: "0px"
spacing:
  inset: "clamp(1.15rem, 4.2vw, 4.25rem)"
  header: "4.25rem"
  control: "2.75rem"
components:
  button-sheet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.85rem"
    height: "{spacing.control}"
  button-sheet-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.85rem"
    height: "{spacing.control}"
  button-marquee:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.95rem"
    height: "{spacing.control}"
    width: "5.25rem"
  button-marquee-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.95rem"
    height: "{spacing.control}"
    width: "5.25rem"
  button-skip:
    backgroundColor: "transparent"
    textColor: "{colors.draw-stroke}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.95rem"
    height: "{spacing.control}"
  button-skip-hover:
    backgroundColor: "{colors.draw-stroke}"
    textColor: "{colors.draw-field}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.95rem"
    height: "{spacing.control}"
  link-skip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.85rem"
  sheet-index:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.85rem"
    height: "{spacing.control}"
  sheet-index-current:
    textColor: "{colors.probe-blue}"
    typography: "{typography.label}"
  title-block:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "1.15rem 1.25rem 1.05rem"
  process-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  header-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
    rounded: "{rounded.none}"
    height: "{spacing.header}"
---

# Design System: Nodewise

## Overview

**Creative North Star: "The Lab Sheet"**

Nodewise is a stack of full-bleed bands. The logo sits at the left of the header and the name is centered in that bar. Hero copy is centered in its band. Quality and what clients receive center their headings. An open field sits above a centered footer. One geometric sans does every job.

The page has four schemes on that same alignment, chosen in the open field. Mono and Ink are grayscale. Lab is cool paper with one probe blue. Zones gives each band its own field, in the order of the skeleton. The default is Mono.

The node mark is the identity exception. Its stroke runs violet to cyan, draws on a black field, and docks onto the header logo. That gradient belongs to the mark. It does not color type, controls, or sections. Until a photograph exists, the hero band carries a measurement grid, crop marks, and a schematic stamp. That blueprint stays inside the hero. It is not a background for the page.

Controls are cells on the sheet. They read Previous, Pause, Next, an index, a tools-band Pause, an intro Skip, and a skip-to-content link. There is no primary marketing button and no text field. Hover inverts a cell to ink. Motion is the mark's draw and dock, an eight-second sheet advance, and a slow tools strip that rests when hovered or paused.

**Key Characteristics:**

- Full-bleed bands, centered headings, logo left, footer centered under an open field
- One face, Hanken Grotesk, from the header name through body and controls
- Mono and Ink stay grayscale. Probe blue appears only in Lab and Zones, and only for the active index, focus, and selection
- One gradient, on the node-mark stroke, never on type
- Flat bands. A change of tone separates sections. No shadow
- A pending photograph stays inside the hero as a blueprint, not as page wallpaper
- Controls are labeled cells that invert on hover

## Colors

Four schemes share one structure. Mono is the default: header and footer `#5c636b`, hero `#e4e7eb`, tools `#d8dce1`, quality `#c5cbcf`, receive `#b3b9bf`, open field `#ffffff`, ink `#1c1f24`. Ink is the same idea at higher contrast, with a `#141518` header and footer. Lab uses paper `#e6e8ec`, plate `#d3d7df`, and probe blue `#1a43a8`. Zones follows the skeleton's band order: gray header and footer `#6a6e74`, salmon hero `#f3c7c1`, pale indigo tools `#e4e2f8`, sage quality `#cfe0cf`, lilac receive `#d9d6f3`.

Band colors are `--header-bg`, `--hero-bg`, `--marquee-bg`, `--quality-bg`, `--receive-bg`, `--field`, and `--footer-bg`, with matching foregrounds. Shared roles: `--paper`, `--ink`, `--ink-soft`, `--line`, `--accent`. In Mono and Ink, `--accent` is the ink, so the index, focus, and selection stay in the gray family.

### Primary

- **Probe Blue** (#1a43a8): The active sheet numeral, the 2px focus outline (offset 3px), and the selection fill. Its scarcity is the point.
- **Mark Violet** (#8C50FF): Start of the node-mark stroke (offset 0). Not a fill.
- **Mark Blue** (#5078FF): Middle stop of that stroke (offset 0.45). Not a second accent.
- **Mark Cyan** (#00C8FF): End of that stroke (offset 1). Not a text color.

### Neutral

- **Lab Paper** (#e6e8ec): Page, header, title block, and the resting field of a control. The sheet itself.
- **Plate** (#d3d7df): The process frame, one step darker than paper, so a photograph reads as set into the sheet.
- **Ink** (#17191e): Text, the structural 1px frame, crop marks, and the hover fill of a control.
- **Soft Ink** (#2a303a): The footer legal line only. Body copy stays ink.
- **Hairline** (#c4c8d0): Dividers. Header edge, band rules, stage rules, the rule inside the title block, and the rules between sheet cells.
- **Selection Text** (#f4f6f8): Text on a probe-blue selection. Not a surface and not a second paper.
- **Draw Field** (#000): The intro backdrop while the mark draws. It fades as the mark docks. Not a page background.
- **Draw Stroke** (#fff): The mark's first stroke, and the intro Skip label. The settled mark replaces this white with the gradient. Skip hover fills with this white and turns the label to the draw field.

### Named Rules

**The Probe Blue Rule.** Probe blue is the active sheet index, the focus ring, and the selection fill. It is not a button fill, a heading color, or a section wash.

**The Mark Gradient Rule.** Violet, blue, and cyan exist only as the node mark's stroke. The pending plate's measurement grid is hairline ink, not a second gradient, and it stays on that plate. Never put the mark gradient on type.

## Typography

**Display Font:** Hanken Grotesk (with sans-serif)
**Body Font:** Hanken Grotesk (with sans-serif)
**Label/Mono Font:** None. Controls use the same face at label size. There is no mono.

**Character:** One geometric sans, precise and practical. The ramp is compact: semibold names with slight negative tracking and a line-height just over 1, body at a reading size with open leading. Section headlines run a step larger than the title-block heading. There is no light display cut. Applied weights are 400 for body, 600 for names and headings, and 500 only on the pending-plate caption.

### Hierarchy

- **Display** (600, clamp(1.9rem, 3.5vw, 3.2rem), line-height 1.04, tracking -0.03em): The title-block heading. The page's one top-level heading. Balanced wrapping.
- **Headline** (600, clamp(2.05rem, 4vw, 3.35rem), line-height 1.05, tracking -0.03em): Band headings. Slightly larger than display. Balanced wrapping.
- **Title** (600, 1.28rem, line-height 1.2, tracking -0.02em): Stage and deliverable names. The sheet name inside the title block stays at body size, still 600, with tracking -0.02em. It does not jump to this step.
- **Body** (400, 1.0625rem, line-height 1.5): Reading text. Scope holds to about 38ch, a sheet caption to about 46ch, a band lead to about 62ch. Scope and sheet caption tighten leading to 1.45.
- **Label** (400, 0.92rem, line-height 1.5): Sheet cells, the tools Pause and Play, and the intro Skip. The sheet index and stage numbers are tabular.
- **Wordmark** (500, clamp(1.35rem, 2.1vw, 1.85rem), line-height 1, tracking -0.03em): The header name, centered in the bar. The footer name repeats weight 600 and tracking -0.03em at 1.15rem, also centered.

### Named Rules

**The One Face Rule.** Hanken Grotesk carries the wordmark, headings, body, and controls. No second family and no display cut.

**The Tight Title Rule.** Names and headings use weight 600 and slight negative tracking. Body stays weight 400 at the reading size. Do not set headings in uppercase or in a light display weight.

## Layout

The page is a column of full-bleed bands, in skeleton order: header, hero, tools, quality, what clients receive, an open field, footer. The header is sticky, 4.25rem, logo at the left inset, name centered in the bar. The hero is full bleed and centers its copy. Its minimum height is clamp(22rem, 46vh, 36rem), and 58svh under 760px. The sheet controls sit centered under the copy. Under 760px the sheet nav stretches to the content width.

Quality and receive center a column capped at 52rem. Headings and leads are centered. Stage and deliverable rows inside that column are left-aligned so the records stay readable. Stage rows are a 2.75rem index column plus the text. From 900px the row is three columns: index, stage, record. The open field grows to at least clamp(8rem, 28vh, 22rem) and holds the scheme switch. The footer is a centered stack on the header color.

The inset is clamp(1.15rem, 4.2vw, 4.25rem).

### Named Rules

**The Band Rule.** Sections are full-bleed bands stacked in skeleton order. Center the band's heading. Do not pin the hero copy to a lower corner, and do not split a band into a side column and a content column.

**The Ruled Row Rule.** Stages and deliverables stack as ruled rows. Separate them with a hairline, not with cards or shadows.

## Elevation & Depth

The sheet is flat. There is no shadow vocabulary. Depth is tonal: plate sitting on paper, and a 1px ink frame around a record (title block, sheet nav, tools pause). Hairlines separate regions. They do not lift them. The sticky header does not cast a shadow. Hover inverts a control to ink. It does not raise it.

Focus is a 2px outline in the scheme accent, 3px outside the element, on focus-visible. In Mono and Ink that accent is the ink. In Lab and Zones it is probe blue. The skip link is the exception: ordinary focus brings it on screen. Selection uses the same accent.

### Named Rules

**The Flat Sheet Rule.** Surfaces are flat. A change of tone, from paper to plate, or a 1px ink frame is the depth. Nothing lifts on hover.

## Shapes

Corners are square. Radius is 0 on the title block, the sheet nav, the tools pause, the intro Skip, and the skip link. Do not round new surfaces.

Two border weights, both 1px. Ink frames a record. The hairline divides content: header, bands, stages, deliverables, the rule under the title-block scope, and the rules between sheet cells.

The node mark is the only circular geometry that belongs to the identity: round caps, ring nodes, and a horizontal violet-to-cyan stroke. Schematic stamps inside a pending plate are 1.5px ink strokes at 0.78 opacity. Crop marks on that same plate are 0.85rem legs of 1px ink, inset 0.75rem. They are plate furniture, not a corner style for cards.

### Named Rules

**The Square Block Rule.** Title blocks, sheet nav, and controls are square. Corner radius stays 0.

**The Hairline and Ink Rule.** The hairline divides content. Ink frames a record: the title block, the sheet nav, and the tools pause cell.

## Components

### Buttons

Cells, not a campaign button. Square, label-sized (0.92rem), minimum height 2.75rem, no radius, no shadow. Resting text is ink. Hover fills the cell with ink and sets the label to paper. The change is instant. Focus uses the probe-blue outline.

- **Sheet cell:** Previous, Pause, and Next. Transparent on the paper nav, a hairline on the right edge, padding 0 0.85rem. Order is Previous, Pause, the index, Next. The last cell has no trailing rule.
- **Tools Pause / Play:** Paper fill, ink rules on the top and left, padding 0 0.95rem, minimum width 5.25rem. It sits at the end of the tools band. Under 760px the rules flip to a bottom edge and the cell aligns to the start of the band. The label reads Pause while the strip moves and Play while it is held.
- **Intro Skip:** Transparent on the draw field, draw-stroke label, 1px border at white 75% opacity, padding 0 0.95rem. Hover fills with draw stroke and sets the label to the draw field. It lives only on the intro.
- **Skip link:** Not a sheet cell. Ink fill, paper text, body size, padding 0.6rem 0.85rem, no underline. It sits off screen at the page inset until keyboard focus, then drops into place above the header.

There is no primary button, no ghost pill, and no text input.

### Navigation

The header is the lockup only: node mark at 2.15rem tall (1.85rem under 760px) and the wordmark, gap 0.7rem, vertically centered in the 4.25rem bar. The mark is hidden until the intro docks it, unless motion is reduced or the intro cannot run, in which case the mark is already there. There is no link row.

The footer is a stack, not a map. Name, one line of body, a contact slot that is text rather than a control, then the year in soft ink.

### Title block

A paper rectangle with a 1px ink frame, padding 1.15rem 1.25rem 1.05rem (1rem under 760px), max width 34rem. It holds the display heading, a scope paragraph, a hairline, then the sheet name and a short caption. It overlays the lower left of the plate. It is the record label for the frame, not a card in a grid.

### Node mark

Five rings and four links, drawn as a stroke, not a fill. Settled stroke: linear gradient from mark violet at 0, through mark blue at 0.45, to mark cyan at 1, left to right. Round caps. Outer rings are a heavier stroke than the links and the center ring.

On load, with motion allowed, the mark draws in white on the draw field (nodes, then links, then the gradient crossfades in), holds briefly, and flies to the header lockup in 780ms with cubic-bezier(0.22, 1, 0.36, 1). The black field fades on the same curve. Skip or Escape shortens the flight to 420ms. Reduced motion skips the sequence and shows the header mark. The gradient does not reappear on any other element.

### Process plate

The frame behind the title block. Plate-colored, square, full width of the shell, photograph cropped to cover when a source exists. While the photograph is missing, and only then, the plate shows a blueprint stand-in: a 28px grid of ink at 7% opacity, four crop marks, a schematic stamp centered near the upper third, and the caption "Photograph pending" (0.98rem, weight 500) beneath the stamp. When the photograph loads, that stand-in is gone. Do not carry the grid, the crops, or the stamp into another section.

Sheets advance every 8 seconds unless the visitor paused, the mouse is over the frame, focus is inside it, the tab is hidden, or motion is reduced. Previous and Next step the sheet. The index shows the current sheet in probe blue at weight 600, then a slash and the last sheet, in tabular figures.

### Tools marquee

A full-shell strip between hairlines, at least 5rem tall. Supplied tool marks sit in a row at 1.85rem tall, with 4.5rem between them, and the row translates across 75s on a linear loop. Hover pauses the loop. The Pause cell pauses it on purpose. Reduced motion stops the animation, hides the duplicate row, and lets the marks wrap. The pause cell itself is hidden when motion is reduced.

### Stage rows

A ruled list. Each row is a tabular index at weight 600, a title at the title step, a short paragraph, and the record that stage leaves. Hairline on top of every row, hairline under the list. On a narrow sheet the record drops under the paragraph. From 900px it takes the third column. Deliverable rows share the hairline, the title step, and the body paragraph, without an index.

### Named Rules

**The Cell Rule.** Actions are labeled cells, not a primary button. The cells are Previous, Pause, Next, the tools Pause and Play, the intro Skip, and the skip link.

**The Pending Plate Rule.** The measurement grid, crop marks, and schematic stamp appear only on a plate whose photograph is missing. They are not wallpaper and not a motif for later sections.

## Do's and Don'ts

### Do:

- **Do** keep the page on lab paper (#e6e8ec) and set photographs into the plate (#d3d7df).
- **Do** frame the title block and the sheet nav with a 1px ink border, and divide rows, bands, and the header with the hairline (#c4c8d0).
- **Do** use probe blue (#1a43a8) for the active index numeral, a 2px focus outline offset 3px, and the selection fill.
- **Do** stroke the node mark with the only gradient: violet (#8C50FF) at 0, blue (#5078FF) at 0.45, cyan (#00C8FF) at 1.
- **Do** leave every corner square (0) and set every role in Hanken Grotesk.
- **Do** invert sheet and tools cells to ink with paper text on hover.
- **Do** honor reduced motion: no intro draw, the header mark visible, the tools strip still.

### Don't:

- **Don't** add a primary marketing button, a project-start control, or a text input.
- **Don't** use probe blue as a button fill, a heading color, or a large surface.
- **Don't** put the mark gradient on type, rules, or backgrounds.
- **Don't** add drop shadows, lifted cards, or hard offset shadows.
- **Don't** round corners, add a second typeface, or set headings as uppercase kickers.
- **Don't** reuse the pending plate's measurement grid, crop marks, or schematic stamp outside a plate that is waiting on a photograph.
- **Don't** treat the black intro field as a page theme. It exists for the draw, then leaves.
