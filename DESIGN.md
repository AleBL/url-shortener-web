---
name: URL Shortener
description: A coat-check counter that hands back a numbered ticket for every long link.
colors:
  counter-mist: "#f6f2f7"
  counter-plum: "#2a1832"
  field-paper: "#ffffff"
  field-paper-dark: "#36223f"
  ink: "#2d1b36"
  ink-dark: "#f5eef8"
  muted-ink: "#66546f"
  muted-ink-dark: "#c5b4cd"
  edge: "#9a8aa3"
  edge-dark: "#8c7896"
  action-plum: "#5b2a75"
  action-rose: "#f2b8cf"
  ticket-lilac: "#dccbf2"
  ticket-lilac-dark: "#d6c4ee"
  stock-muted: "#57445f"
  serial-raspberry: "#ad1450"
  danger: "#b3261e"
  danger-dark: "#ff9a8a"
  perforation: "rgb(45 27 54 / 0.45)"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  display-wide:
    fontFamily: "Public Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 4.1vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.04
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
    backgroundColor: "{colors.action-plum}"
    textColor: "{colors.white}"
    typography: "{typography.lead}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 32px"
    height: "60px"
  button-primary-dark:
    backgroundColor: "{colors.action-rose}"
    textColor: "{colors.counter-plum}"
    rounded: "{rounded.DEFAULT}"
  button-ticket-copy:
    backgroundColor: "{colors.action-plum}"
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
    backgroundColor: "{colors.ticket-lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "32px"
  ticket-dark:
    backgroundColor: "{colors.ticket-lilac-dark}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  ticket-blank:
    backgroundColor: "{colors.ticket-lilac}"
    textColor: "{colors.stock-muted}"
    rounded: "{rounded.md}"
    padding: "32px"
  history-row:
    backgroundColor: "{colors.ticket-lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.DEFAULT}"
  language-switch:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.md}"
    padding: "3px"
    height: "44px"
  language-switch-active:
    backgroundColor: "{colors.ticket-lilac}"
    textColor: "{colors.ink}"
    rounded: "3px"
    height: "36px"
  theme-switch:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "44px"
---

# Design System: URL Shortener

## Overview

**Creative North Star: "The Coat-Check Counter"**

The page is a cloakroom counter. You hand over a long link and get back a numbered lilac ticket that brings it back; earlier tickets wait below as stubs. Everything off the ticket is the counter: a pale lilac mist by day, deep plum at night. The paper object and its raspberry serial number carry the identity, and plum is the single action colour. No logo mark, no hero glow, no pill field.

Density is calm. On phones and tablets everything stacks in one left-aligned column: title, a wide field with a plum button, the ticket directly under the field. From xl the counter splits in two, the person's side (title and form) on the left and the ticket with its stubs on the right, like a translator's input beside output. A blank ticket waits on the counter before the first link, so the first viewport already shows what the page hands back. Depth comes from paper against counter, never from shadow. Motion is one gesture: the ticket unrolls downward out of the field when it is issued.

The voice of the interface is honest about waiting. Slow servers and rate limits are told in the neutral muted voice with a counted wait; danger red is reserved for the person's own typing mistake, raspberry for the freshly issued number.

**Key Characteristics:**

- Lilac ticket stock on a lilac-mist counter by day and a deep plum counter at night; the paper barely changes between themes.
- Serial raspberry appears once per screen, on the newest code. Actions are plum (rose on the dark counter).
- The theme follows the system until the person picks one with the header toggle; the choice is then saved.
- Public Sans for interface, Zilla Slab with lining figures for every code.
- Flat: no shadows, no gradients; 4 to 6 px corners; dashed perforation with punched notches.
- 44 px targets, visible 2 px ink focus ring, every visible string through i18n (pt-BR and en).

## Colors

A soft lilac counter with one paper material, one printed raspberry and one plum for actions.

Both themes are declared in `index.css`: light on `:root`, dark on `:root[data-theme="dark"]`, each with its own `color-scheme`. `public/theme.js` sets `data-theme` before the first paint from the saved choice (`url-shortener:theme` in localStorage) or the system preference; it is an external file because the production CSP blocks inline scripts. Until the person picks a theme the page follows the system live; after that the saved choice wins. Once chosen, both `theme-color` metas take the current ground so the browser bar matches.

### Primary

- **Ticket Lilac** (`ticket-lilac`, dark `ticket-lilac-dark`): the stock of the issued ticket, the blank ticket, every history stub, the active language segment, and the `::selection` background. It is a physical object lying on the counter, so it stays lilac when the counter goes dark; the dark value is one step lower only to avoid glare on the plum ground.
- **Serial Raspberry** (`serial-raspberry`): the printed number on the freshly issued ticket, the text caret, and the favicon numeral. Same value in both themes, because it is always printed on lilac.
- **Action Plum** (`action-plum`, dark `action-rose`): the Shorten button fill, and the Copy fill on the ticket in both themes (the ticket keeps its daytime ink). On the dark counter Shorten turns rose with plum text, so it stays the brightest object after the ticket.

### Neutral

- **Counter Mist / Counter Plum** (`counter-mist`, dark `counter-plum`): page ground, browser `theme-color`, and the fill of perforation notches. The manifest uses the mist; the maskable and Apple touch icons sit on counter plum.
- **Field Paper** (`field-paper`, dark `field-paper-dark`): the URL field and the frame of the header controls.
- **Ink** (`ink`, dark `ink-dark`): text and focus outline. On the ticket the ink stays dark plum in both themes (ticket text, outline buttons, ticket focus rings).
- **Muted Ink** (`muted-ink`, dark `muted-ink-dark`): subtitle, placeholder, inactive language, the neutral message voice. On the ticket, labels and hosts use **Stock Muted** (`stock-muted`).
- **Edge** (`edge`, dark `edge-dark`): field border at rest, header control frames (at 60 %), scrollbar thumb.
- **Perforation** (`perforation`): the dashed tear line, ticket ink at 45 %.

### Semantic

- **Danger** (`danger`, dark `danger-dark`): invalid input only. Message text and field border, always with an alert icon.

### Named Rules

**The One Serial Rule.** Serial raspberry marks only the code on the ticket just issued. History codes, stub repeats and everything else print in ink.

**The Paper Stays Paper Rule.** Ticket stock is lilac in both themes; only the counter and the actions change with the theme.

**The One Action Colour Rule.** Plum (rose on the dark counter) is for things you press to move forward: Shorten and the ticket's Copy. Raspberry never fills a button.

**The Not Your Fault Rule.** Danger red is for what the person typed (client validation and a 400 from the API). Server errors, network loss, timeouts, 429 and the cold-start wait speak in muted ink with their own icon.

## Typography

**Display Font:** Public Sans Variable (with ui-sans-serif, system-ui)
**Code Font:** Zilla Slab 700 (with Rockwell, ui-serif)

**Character:** A sober civic grotesque for the counter's signage, and a stamped slab for the numbers on the tickets. Both are self-hosted (`@fontsource`), required by the production CSP (`default-src 'self'`).

### Hierarchy

- **Display** (700, 2.125rem phone, 3rem from sm, `clamp(3.25rem, 4.1vw, 3.75rem)` from xl with line-height 1.04, otherwise 1.08, -0.02em, balanced): the single h1. At xl it breaks after the comma in both languages within the 5fr side column.
- **Wordmark** (700, 1.25rem, -0.01em): the product name as plain text, top left.
- **Lead** (400, 1.125rem): subtitle in muted ink; also the URL field and primary button (600).
- **Body** (400 to 600, 1rem): section heading (600), history and stub text (0.875 to 1.0625rem).
- **Message** (400, 0.9375rem, line-height 1.375): the line under the field. Elapsed seconds sit inline in full ink with tabular figures.
- **Label** (700, 0.75rem, 0.1em, uppercase): ticket field names ("Short link", "Destination"), printed on the ticket like the fields of a real claim check. Only on lilac stock.
- **Code Hero** (Zilla Slab 700, `min(6.5rem, 16.5cqi)`, line-height 0.86, no wrap): the issued code, sized to the ticket's container so six of the widest letters never wrap.
- **Code Row** (Zilla Slab 700, 1.875rem, 44 px line): codes in history stubs.
- **Code Stub** (Zilla Slab 700, 1.125rem): the number repeated on the ticket stub, hidden from screen readers.

### Named Rules

**The Lining Figures Rule.** Every code uses lining numerals (`font-variant-numeric: lining-nums`); Zilla Slab's old-style 3, 7 and 9 drop below the line, which reads wrong in something people retype.

**The Inline Link Rule.** Host and code are inline-level spans inside one element, because the clipboard fallback selects that element; a block between them would put a line break inside the copied URL.

## Layout

Below xl, one column: 64rem (1024 px) of content, centred, with 20 px side padding on phones and 32 px from sm. Header, h1, form, ticket and history all share it, left-aligned.

From xl (1280 px) the column widens to 88rem with 48 px padding and splits in two (`counter-grid` in `index.css`): a 5fr side for the title, lead and form, a 6fr side for the ticket and the history, 5rem apart. The left side is sticky (2.5rem from the top), so the field stays in reach while the stubs scroll. Grid areas are named (`side`, `ticket`, `history`) and DOM order matches reading order; the history row is the flexible one, so the stubs start right under the ticket.

- **Form:** stacks on phones as field, message, button, so a message never lands below the button. From sm the button sits beside the field and the message spans under both, with a reserved line so nothing jumps.
- **Ticket:** container-aware, not viewport-aware. Body over stub (perforation horizontal) until the ticket itself is 56rem wide; from there the stub becomes a fixed 20rem column to the right with the perforation upright. In practice: side by side in the single column from about 960 px, stacked again in the xl right column, where the code gets the full width.
- **History rows:** also container-aware, measured on the list. From 42rem, code and destination sit side by side (20rem destination column, vertical perforation). Below 56rem the host takes its own line and Copy is pinned to the bottom right, on the code's 44 px line; from 56rem host, code and Copy share one line.
- **Rhythm:** 8 px between history rows, 12 px between controls, 24 px from form to ticket (0 at xl, where the ticket tops the right column), 48 px before history, ticket padding 20 px (phone) and 32 px (sm up).

## Elevation & Depth

Flat. There are no shadows and no gradients anywhere. Depth is material: lilac paper lying on the counter, and notches cut through the paper in the counter's colour. The only movement in depth is the issue animation, a downward clip-path reveal with a 0.5 rem drop (420 ms, `cubic-bezier(0.16, 1, 0.3, 1)`), skipped under reduced motion. While a request is out, the blank ticket's boxes fade in turn (1.2 s, 120 ms apart), as if the number were being printed; also skipped under reduced motion.

### Named Rules

**The Paper On Counter Rule.** Separation comes from colour and material, never from cast shadow.

## Shapes

Small, near-square corners: 4 px on the field, buttons and history stubs, 6 px on the issued ticket; 2 px only on text-style buttons where it shapes the focus ring. The signature shape is the perforation: a 2 px dashed tear line with a round punched notch at each end (20 px on the ticket, 12 px on history stubs), filled with the ground colour so it reads as a hole. The favicon repeats the ticket silhouette with side notches and a raspberry numeral.

## Components

### Buttons

- **Primary (Shorten):** plum fill with white text; rose fill with plum text on the dark counter; 4 px corners, 56 px tall on phones and 60 px from sm, 600 weight. Hover drops the fill to 85 %.
- **Busy:** not disabled. Full colour, spinning loader, label changes to "Shortening", `aria-busy` and `aria-disabled`.
- **Disabled** (empty field, 429 countdown): same fill at 45 % opacity, which reads as a soft lilac, not-allowed cursor.
- **Ticket Copy:** plum fill on lilac, white text, in both themes, 44 px, copy icon. "Copy" and "Copied!" share one grid cell so the width never changes.
- **Ticket outline** (Open, history Copy): 1 to 1.5 px dark ink border, transparent; hover tints with 10 % ink.
- **Text buttons** (Clear): underlined, 44 px tall.

### Inputs / Fields

- **Style:** field paper background, 1 px edge border, 4 px corners, 1.125rem text, 56/60 px tall.
- **Hover / Focus:** border turns ink; focus ring sits flush (offset 0).
- **Error:** `aria-invalid` turns the border danger; message below in danger with alert icon.

### Ticket (signature)

Lilac card, 6 px corners. Body: uppercase "Short link" label, optional "already shortened" note, muted host, hero code in serial raspberry, Copy and Open. Perforation, then the stub: "Destination" label with the code repeated in small slab, and the destination clamped to four lines. Copy takes focus on issue, so Enter copies.

### Blank Ticket

The ticket before the first link, in the place the issued one will take: same lilac stock, labels and perforation, with a muted line ("Your short link comes out here.") where the host goes, six empty character boxes (2 px ink at 25 %) at the code's size and line, and a muted "The long link you paste." on the stub. No buttons. It keeps the issued ticket's height, so nothing jumps when the code prints. Hidden from screen readers (`aria-hidden`): it illustrates what the subtitle already says. Replaced by the issued ticket for the rest of the visit.

### History Stub

A smaller ticket: 4 px corners, muted host, ink slab code, outline Copy, 12 px notches, destination truncated past the perforation. The row already on the ticket above is hidden.

### Navigation

Text wordmark left (it may wrap to two lines on a 320 px screen). On the right, two controls share one frame style: field paper, a 1 px edge at 60 %, 6 px corners, 44 px tall.

- **Language switch:** a segmented control, PT and EN. The active segment is filled with ticket stock in ink with `aria-pressed`; the inactive one is muted and turns ink on hover. Each segment carries `lang` and its full language name for screen readers ("PT Português"); a `::before` extends the hit area to 44 px.
- **Theme switch:** one 44 px icon button. A moon on the light page, a sun on the dark one; its name says the theme it switches to ("Switch to dark theme"). Pressing it saves the choice and repaints at once, with no transition.

### Message Line

One live region under the field: danger for invalid input, muted for everything else. The wait is staged at 3 s, 15 s and 40 s with a labelled elapsed count ("waiting 12s"); the 429 countdown ticks visibly while screen readers hear the total once.

## Do's and Don'ts

### Do:

- **Do** keep serial raspberry on the newest code only.
- **Do** keep ticket stock lilac in both themes and cut notches in the ground colour.
- **Do** size hero codes to the ticket with container units (`min(6.5rem, 16.5cqi)`) and keep host and code inline in one element.
- **Do** keep every target at least 44 px and use the global focus ring: 2 px ink outline, 3 px offset (dark plum ink on lilac).
- **Do** keep the caret serial raspberry and `::selection` in ticket stock.
- **Do** give busy states full colour plus words; reserve 45 % opacity for truly disabled.
- **Do** pair every message with an icon and route all copy through i18n.

### Don't:

- **Don't** use danger red for server, network, timeout, 429 or waiting messages.
- **Don't** fill a button with raspberry, or use plum for anything that is not an action.
- **Don't** add shadows, gradients or an icon logo.
- **Don't** round corners past 6 px or turn the field into a pill.
- **Don't** centre the hero or the form.
- **Don't** use old-style figures in a code.
