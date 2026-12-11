---
name: URL Shortener
description: A coat-check counter that hands back a numbered ticket for every long link.
colors:
  counter-grey: "#e6e5e1"
  counter-grey-dark: "#171513"
  field-paper: "#fbfaf8"
  field-paper-dark: "#221f1d"
  ink: "#1d1b1a"
  ink-dark: "#edeae6"
  muted-ink: "#57514d"
  muted-ink-dark: "#b3aca6"
  edge-grey: "#8f8984"
  edge-grey-dark: "#7a736d"
  ticket-salmon: "#f3c4b0"
  ticket-salmon-dark: "#ebbca8"
  serial-red: "#c42a2f"
  danger: "#b3261e"
  danger-dark: "#ff8a7a"
  perforation: "rgb(29 27 26 / 0.45)"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  display-mobile:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  wordmark:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
  body:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  message:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.1em"
  code-hero:
    fontFamily: "Zilla Slab, Rockwell, ui-serif, serif"
    fontSize: "min(6.5rem, 16.5cqi)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "0.01em"
    fontFeature: "lnum"
  code-row:
    fontFamily: "Zilla Slab, Rockwell, ui-serif, serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: "44px"
    fontFeature: "lnum"
  code-stub:
    fontFamily: "Zilla Slab, Rockwell, ui-serif, serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "lnum"
rounded:
  sm: "2px"
  DEFAULT: "4px"
  md: "6px"
spacing:
  row-gap: "8px"
  control-gap: "12px"
  card-sm: "20px"
  card: "32px"
  section: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.lead}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 32px"
    height: "60px"
  button-primary-dark:
    backgroundColor: "{colors.ink-dark}"
    textColor: "{colors.counter-grey-dark}"
    rounded: "{rounded.DEFAULT}"
  button-ticket-copy:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 20px"
    height: "44px"
  button-ticket-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 20px"
    height: "44px"
  input-url:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 20px"
    height: "60px"
  ticket:
    backgroundColor: "{colors.ticket-salmon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "32px"
  ticket-dark:
    backgroundColor: "{colors.ticket-salmon-dark}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  history-row:
    backgroundColor: "{colors.ticket-salmon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.DEFAULT}"
---

# Design System: URL Shortener

## Overview

**Creative North Star: "The Coat-Check Counter"**

The page is a cloakroom counter. You hand over a long link and get back a numbered salmon ticket that brings it back; earlier tickets wait below as stubs. Everything off the ticket is a cool grey counter in plain ink, so the paper object and its red serial number carry the whole identity. No logo mark, no hero glow, no pill field.

Density is calm and single-column: one left-aligned column for header and content, a wide field with an ink button, the ticket directly under the field. Depth comes from paper against counter, never from shadow. Motion is one gesture: the ticket unrolls downward out of the field when it is issued.

The voice of the interface is honest about waiting. Slow servers and rate limits are told in the neutral muted voice with a counted wait; red is reserved for the person's own typing mistake and for the freshly issued number.

**Key Characteristics:**

- Salmon ticket stock on a grey counter, identical paper in both themes.
- Serial red appears once per screen, on the newest code.
- Public Sans for interface, Zilla Slab with lining figures for every code.
- Flat: no shadows, no gradients; 4 to 6 px corners; dashed perforation with punched notches.
- 44 px targets, visible 2 px ink focus ring, every visible string through i18n (pt-BR and en).

## Colors

A restrained neutral counter with one paper material and one printed red.

### Primary

- **Ticket Salmon** (`ticket-salmon`, dark `ticket-salmon-dark`): the stock of the issued ticket and every history stub. Also the `::selection` background. It is a physical object lying on the counter, so it stays salmon when the counter goes dark; the dark value is one step lower only to avoid glare on the near-black ground.
- **Serial Red** (`serial-red`): the printed number on the freshly issued ticket, the text caret, and the favicon numeral. Same value in both themes, because it is always printed on salmon.

### Neutral

- **Counter Grey** (`counter-grey`, dark `counter-grey-dark`): page ground, browser `theme-color`, manifest colours, and the fill of perforation notches.
- **Field Paper** (`field-paper`, dark `field-paper-dark`): the URL field only.
- **Ink** (`ink`, dark `ink-dark`): text, primary button fill, focus outline. On the ticket the ink stays dark in both themes (ticket text, Copy fill, outline buttons, ticket focus rings).
- **Muted Ink** (`muted-ink`, dark `muted-ink-dark`): subtitle, placeholder, inactive language, the neutral message voice, ticket labels and hosts.
- **Edge Grey** (`edge-grey`, dark `edge-grey-dark`): field border at rest, language divider, scrollbar thumb.
- **Perforation** (`perforation`): the dashed tear line, ink at 45 %.

### Semantic

- **Danger** (`danger`, dark `danger-dark`): invalid input only. Message text and field border, always with an alert icon.

### Named Rules

**The One Serial Rule.** Serial red marks only the code on the ticket just issued. History codes, stub repeats and everything else print in ink.

**The Paper Stays Paper Rule.** Ticket stock is salmon in both themes; only the counter changes with the colour scheme.

**The Not Your Fault Rule.** Danger red is for what the person typed (client validation and a 400 from the API). Server errors, network loss, timeouts, 429 and the cold-start wait speak in muted ink with their own icon.

## Typography

**Display Font:** Public Sans Variable (with ui-sans-serif, system-ui)
**Code Font:** Zilla Slab 700 (with Rockwell, ui-serif)

**Character:** A sober civic grotesque for the counter's signage, and a stamped slab for the numbers on the tickets. Both are self-hosted (`@fontsource`), required by the production CSP (`default-src 'self'`).

### Hierarchy

- **Display** (700, 2.125rem phone, 3rem from sm, line-height 1.08, -0.02em, balanced): the single h1.
- **Wordmark** (700, 1.25rem, -0.01em): the product name as plain text, top left.
- **Lead** (400, 1.125rem): subtitle in muted ink; also the URL field and primary button (600).
- **Body** (400 to 600, 1rem): section heading (600), history and stub text (0.875 to 1.0625rem).
- **Message** (400, 0.9375rem, line-height 1.375): the line under the field. Elapsed seconds sit inline in full ink with tabular figures.
- **Label** (700, 0.75rem, 0.1em, uppercase): ticket field names ("Short link", "Destination"), printed on the ticket like the fields of a real claim check. Only on salmon stock.
- **Code Hero** (Zilla Slab 700, `min(6.5rem, 16.5cqi)`, line-height 0.86, no wrap): the issued code, sized to the ticket's container so six of the widest letters never wrap.
- **Code Row** (Zilla Slab 700, 1.875rem, 44 px line): codes in history stubs.
- **Code Stub** (Zilla Slab 700, 1.125rem): the number repeated on the ticket stub, hidden from screen readers.

### Named Rules

**The Lining Figures Rule.** Every code uses lining numerals (`font-variant-numeric: lining-nums`); Zilla Slab's old-style 3, 7 and 9 drop below the line, which reads wrong in something people retype.

**The Inline Link Rule.** Host and code are inline-level spans inside one element, because the clipboard fallback selects that element; a block between them would put a line break inside the copied URL.

## Layout

One column: 64rem (1024 px) of content, centred, with 20 px side padding on phones and 32 px from sm. Header, h1, form, ticket and history all share it, left-aligned.

- **Form:** stacks on phones as field, message, button, so a message never lands below the button. From sm the button sits beside the field and the message spans under both, with a reserved line so nothing jumps.
- **Ticket:** body over stub on phones and tablets (perforation horizontal); from lg the stub becomes a fixed 20rem column to the right with the perforation upright.
- **History rows:** from md, code and destination sit side by side (20rem destination column, vertical perforation). Below lg the host takes its own line and Copy is pinned to the bottom right, on the code's 44 px line; from lg host, code and Copy share one line.
- **Rhythm:** 8 px between history rows, 12 px between controls, 24 px from form to ticket, 48 px before history, ticket padding 20 px (phone) and 32 px (sm up).

## Elevation & Depth

Flat. There are no shadows and no gradients anywhere. Depth is material: salmon paper lying on a grey counter, and notches cut through the paper in the counter's colour. The only movement in depth is the issue animation, a downward clip-path reveal with a 0.5 rem drop (420 ms, `cubic-bezier(0.16, 1, 0.3, 1)`), skipped under reduced motion.

### Named Rules

**The Paper On Counter Rule.** Separation comes from colour and material, never from cast shadow.

## Shapes

Small, near-square corners: 4 px on the field, buttons and history stubs, 6 px on the issued ticket; 2 px only on text-style buttons where it shapes the focus ring. The signature shape is the perforation: a 2 px dashed tear line with a round punched notch at each end (20 px on the ticket, 12 px on history stubs), filled with the ground colour so it reads as a hole. The favicon repeats the ticket silhouette with side notches and a red numeral.

## Components

### Buttons

- **Primary (Shorten):** ink fill, white text (inverts in dark), 4 px corners, 56 px tall on phones and 60 px from sm, 600 weight. Hover drops the fill to 85 %.
- **Busy:** not disabled. Full ink, spinning loader, label changes to "Shortening", `aria-busy` and `aria-disabled`.
- **Disabled** (empty field, 429 countdown): same ink fill at 45 % opacity, not-allowed cursor.
- **Ticket Copy:** dark ink fill on salmon, white text, 44 px, copy icon. "Copy" and "Copied!" share one grid cell so the width never changes.
- **Ticket outline** (Open, history Copy): 1 to 1.5 px dark ink border, transparent; hover tints with 10 % ink.
- **Text buttons** (Clear, language): underlined or underlined-when-active, 44 px tall.

### Inputs / Fields

- **Style:** field paper background, 1 px edge-grey border, 4 px corners, 1.125rem text, 56/60 px tall.
- **Hover / Focus:** border turns ink; focus ring sits flush (offset 0).
- **Error:** `aria-invalid` turns the border danger; message below in danger with alert icon.

### Ticket (signature)

Salmon card, 6 px corners. Body: uppercase "Short link" label, optional "already shortened" note, muted host, hero code in serial red, Copy and Open. Perforation, then the stub: "Destination" label with the code repeated in small slab, and the destination clamped to four lines. Copy takes focus on issue, so Enter copies.

### History Stub

A smaller ticket: 4 px corners, muted host, ink slab code, outline Copy, 12 px notches, destination truncated past the perforation. The row already on the ticket above is hidden.

### Navigation

Text wordmark left; PT | EN toggle right. Inactive language is muted 500; active is ink, bold, underlined with a 6 px offset.

### Message Line

One live region under the field: danger for invalid input, muted for everything else. The wait is staged at 3 s, 15 s and 40 s with a labelled elapsed count ("waiting 12s"); the 429 countdown ticks visibly while screen readers hear the total once.

## Do's and Don'ts

### Do:

- **Do** keep serial red on the newest code only.
- **Do** keep ticket stock salmon in both themes and cut notches in the ground colour.
- **Do** size hero codes to the ticket with container units (`min(6.5rem, 16.5cqi)`) and keep host and code inline in one element.
- **Do** keep every target at least 44 px and use the global focus ring: 2 px ink outline, 3 px offset (dark ink on salmon).
- **Do** keep the caret serial red and `::selection` in ticket stock.
- **Do** give busy states full colour plus words; reserve 45 % opacity for truly disabled.
- **Do** pair every message with an icon and route all copy through i18n.

### Don't:

- **Don't** use danger red for server, network, timeout, 429 or waiting messages.
- **Don't** add shadows, gradients or an icon logo.
- **Don't** round corners past 6 px or turn the field into a pill.
- **Don't** centre the hero or the form.
- **Don't** use old-style figures in a code.
