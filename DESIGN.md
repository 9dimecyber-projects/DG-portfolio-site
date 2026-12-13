---
name: Dominique Gowens — Portfolio (9Dime Cyber)
description: A senior security and cloud engineer's portfolio, set as a quiet two-column résumé (v9; v8 drew it as a network diagram).
colors:
  carbon: "#000000"
  steel: "#121212"
  slate: "#2e2e2e"
  ink: "#ededed"
  heading: "#ffffff"
  muted: "#b3b3b3"
  line-ui: "#6b6b6b"
  accent: "#ff0000"
  accent-hover: "#ff4d4d"
  on-accent: "#000000"
typography:
  display:
    fontFamily: "Chakra Petch, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 8vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Chakra Petch, Arial Narrow, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Montserrat, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Montserrat, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Montserrat, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.16em"
  numeral:
    fontFamily: "Chakra Petch, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    fontFeature: "tnum"
rounded:
  none: "0px"
  bevel: "6px"
  bevel-lg: "12px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.bevel}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-primary-disabled:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.muted}"
  button-ghost:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.heading}"
    rounded: "{rounded.bevel}"
    padding: "0 24px"
    height: "48px"
  input:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bevel}"
    padding: "12px 16px"
    height: "48px"
  ingress-panel:
    backgroundColor: "{colors.steel}"
    rounded: "{rounded.bevel-lg}"
    padding: "48px"
  tag:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.bevel}"
    padding: "0 8px"
  skill-chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.bevel}"
    padding: "4px 12px"
  nav-link:
    textColor: "{colors.muted}"
    height: "44px"
  nav-link-active:
    textColor: "{colors.heading}"
---

> **v9 "Refined" (2026-12-12) supersedes the topology parts of this file.** Removed: the dashed
> red trust boundary, zone numbers 00–06, zone nodes, nav numbers, the "ingress" framing and the
> topology proof-row link. Kept: palette, both typefaces, chamfered corners, the rail | body row
> grid (rail now left-aligned, 11rem, 3rem gutter), status = mark + word, red = active only.
> New: sections ruled by a hairline with a full-width Chakra Petch heading; a 3-up proof row under
> the hero; one `.row__lead` line per role (promoted from that role's own bullets, no new claims)
> above muted detail bullets; skills as a plain dot-separated list; secondary actions as `.link`
> text links with an arrow; the nav link for the section in view gets a red underline
> (`aria-current="location"`). Body text 17px. Where the sections below describe topology
> furniture, `style.css` is the source of truth.
>
> **Hero (2026-12-13): live network map.** A `<canvas>` (`script.js` §5) draws users, endpoints and
> on-prem AD routed through a conditional-access + MFA core to Microsoft 365, Azure and AWS, with
> Defender and Sentinel collecting logs; satellites (Exchange Online, SharePoint, Teams, Azure VDI)
> on wide screens. Red packets = access, a white ring = a refused sign-in, grey dashed = logs.
> ≥1100px: full-bleed behind the text, nodes placed right of `.hero__text`; below: a 300px banner
> above the name, max 640px wide. Still frame under reduced motion; paused off screen or in a
> hidden tab. Decorative (`aria-hidden`). The headshot moved to the About rail.
> Busier pass (2026-12-13): more traffic; wide screens add Internet → Firewall · IDS/IPS (drops
> ~30%, small ring) → core, DNS · DHCP on AD, Backup & DR replicating on-prem → Azure, and
> vulnerability scans probing endpoints + AWS; a red-outlined DLP tag on the core → M365 link.

# Design System: Dominique Gowens — Portfolio (9Dime Cyber)

<!-- Development-only file. Excluded from deploy by .vercelignore. Documented from the shipped build (index.html, projects.html, style.css, script.js) on 2026-09-25. -->

## Overview

**Creative North Star: "The Network Diagram"**

The page is drawn as the engineer's own network diagram. A narrow metadata rail on the left and the content column on the right are split by one dashed red trust boundary. Every section is a numbered zone (00 to 06) that hangs off that boundary by a small rotated-square node, and the zone being read fills its node red. The hero is zone 00, the core: the name is the node the boundary starts from. The same grammar carries to the case-study page, where the page is one zone and each case study sits beneath it as a hairline-ruled block.

The world is black, precise and quiet. Carbon ground, near-white ink, grey hairlines at a single 1px weight, and one saturated red that means "this is the active thing". Two faces with separate jobs: Chakra Petch, whose 45° chamfers echo the 9DIME wordmark, for the name, zone titles and numerals; Montserrat for everything read, and for wide-tracked caps labels that repeat the "C Y B E R" move in the logo. Corners are chamfered where the browser supports `corner-shape: bevel` and square elsewhere; nothing is ever rounded. Motion is state change only (200ms); nothing enters.

Confirmed rejections, from the build and PRODUCT.md: a centred dark hero, a card grid, neon-terminal "hacker" styling, frosted-glass headers, entrance animations, and colour as the only carrier of status.

**Key Characteristics:**
- Rail | boundary | body: a three-part grid every zone is built from.
- One dashed red trust boundary, one line weight (1px), one accent.
- Numbered zones with diamond nodes; scroll position lights the current node.
- Chamfered, never rounded.
- Status is a drawn mark plus a word, never colour alone.
- Flat: depth comes from one tonal lift (Steel) for the Contact ingress, not shadows.

## Colors

A near-monochrome carbon palette with a single brand red held back for the active thing.

### Primary
- **Signal Red** (`accent`): the brand red. It marks the trust boundary, the active zone's node and number, the primary action, keyboard focus, text selection and the caret. On black it measures 5.25:1.
- **Hot Signal** (`accent-hover`): hover state of the primary button and the form's error message (6.42:1 on black).
- **Label on Red** (`on-accent`): any text sitting on red is black. White on this red is 4.00:1 and fails AA.

### Neutral
- **Carbon** (`carbon`): the page ground, the sticky header, and inputs inside the ingress panel.
- **Steel** (`steel`): the one lifted surface. The Contact ingress panel and the headshot mat.
- **Slate Hairline** (`slate`): every structural hairline (header and footer rules, case-study dividers, metric rows, skill chips, the topology link). 1.66:1 on black: decorative only, never text.
- **Wire Grey** (`line-ui`): idle nodes, input borders, ghost-button and tag frames. 3.94:1, enough for UI boundaries.
- **Ink** (`ink`): body text, 18.76:1.
- **Heading White** (`heading`): headings, the name, emphasised figures, active nav text.
- **Muted** (`muted`): secondary text: ledes, org lines, dates, idle nav, captions. 8.83:1.

### Named Rules
**The One Job Rule.** Red marks the active thing: the trust boundary, the zone being read, the primary action, focus. Tags, badges, status marks and headings are never red; "current" is shown with a brighter frame (`ink` instead of `line-ui`), not a hue.

**The Black Label Rule.** Anything filled red carries a black label. Never put white or ink text on `accent`.

**The Slate Is Not Text Rule.** `slate` draws lines. It never colours a glyph a reader must read.

## Typography

**Display Font:** Chakra Petch 600 (with Arial Narrow, sans-serif), self-hosted, `font-display: swap`
**Body Font:** Montserrat variable 400–600 (with the system UI stack), self-hosted, `font-display: optional`

**Character:** Chakra Petch is the engineered voice, chamfered like the wordmark and used only where a thing is being named or counted. Montserrat is the plain speaking voice, and when set in wide-tracked caps it becomes the diagram's labelling.

### Hierarchy
- **Display** (Chakra Petch 600, `clamp(2.75rem, 11vw, 5.5rem)`, 0.98): the name only, as zone 00's title.
- **Headline** (Chakra Petch 600, `clamp(1.75rem, 5vw, 2.5rem)`, 1.1, balanced): zone titles. Case-study titles use the same face at 1.75rem, rising to 2.5rem at 900px.
- **Title** (Montserrat 600, 1.25rem, 1.35, balanced): row titles such as job titles and project names.
- **Body** (Montserrat 400, 1rem, 1.7): prose, capped at 58–68ch depending on context. Never below 1rem for prose. Secondary lines drop to 0.875rem.
- **Label** (Montserrat 600, 0.75rem, uppercase, 0.12–0.16em tracking): rail labels, form field labels, fact-strip terms, case-study sub-headings, tags. The hero role line is the one larger instance (0.875rem, 0.22em).
- **Numeral** (Chakra Petch 600, tabular figures): zone numbers (0.875rem, 1.25rem in the desktop rail), nav indices (0.75rem), topology figures and metric values (1rem).

Type steps run about 1.25× apart: 12, 14, 16, 20, 28, 40px, plus the display clamp.

### Named Rules
**The Named-Or-Counted Rule.** Chakra Petch appears only on the name, zone and case-study titles, and numerals. Everything that is read in sentences is Montserrat.

**The Wide Caps Rule.** Uppercase text is always Montserrat 600 at 0.75–0.875rem with 0.12em or more tracking, and it labels something that has content under or beside it. It never sits above a heading as an introduction.

## Layout

Mobile-first. The container is 1120px max with side padding of 1.25rem (2rem from 900px).

Every zone is built from one row grid: `rail | body`, with a gutter the trust boundary runs down the centre of. The rail is 0px on phones, 10rem from 900px and 12rem from 1200px. The gutter is 2rem, then 4rem from 900px. On phones the rail content stacks after the row title as a wrapping meta line, so metadata never reads as a kicker above a heading. From 900px, dates, statuses and labels move into the right-aligned rail, left of the boundary.

The hero body at 900px+ is an off-centre two-column grid: text `1fr` beside a 260px headshot, with the three-node topology strip spanning the full width beneath. At 640px+ the strip becomes three columns wired by a horizontal slate link into the boundary; below that, its diamond marks sit directly on the boundary.

Spacing is an 8pt scale (4–96px) and nothing sits off it. Zones are separated by 64px (96px from 900px); rows within a zone by 32px. Breakpoints: 640px, 900px, 1200px. Touch targets are at least 44px; buttons and inputs are 48px.

**The Boundary Arithmetic Rule.** The boundary's x position is always `pad + rail + gutter / 2`. Anything that attaches to it (zone nodes, topology marks, the topology link) derives its position from those same three variables, never from a magic number.

## Elevation & Depth

Flat. There are no box-shadows anywhere in the system. Depth is one tonal step: Steel lifts the Contact ingress off the Carbon page (and the ingress's own inputs drop back to Carbon to read as wells). The sticky header is solid Carbon over a slate bottom hairline, not blurred glass.

### Named Rules
**The One Lift Rule.** Steel is the only raised surface, and it marks the ingress, the point where outside traffic crosses the boundary. Do not introduce a second surface tone or any shadow.

## Shapes

Corners are chamfered, never rounded. Components set `border-radius: var(--bevel)` with `corner-shape: bevel`; `--bevel` is 6px where `corner-shape` is supported and 0px elsewhere, so unsupported browsers fall back to square, which is still on-brand. Larger surfaces (the ingress panel, the headshot) use a 12px chamfer.

Recurring geometry: the 45°-rotated square. Zone nodes (11px), topology marks (7px) and list bullets (5px) are all hairline diamonds drawn in CSS. Lines are 1px everywhere; the only dashed line is the trust boundary (8px dash, 8px gap, 0.7 opacity).

**The One Weight Rule.** Every line is 1px (`--hair`). Emphasis comes from line colour (slate, then wire grey, then ink), never from thickness. The single exception is the 2px focus outline.

## Components

### Buttons
Compact, labelled plainly, chamfered.
- **Shape:** chamfered (6px bevel), 48px tall, 24px side padding, Montserrat 600 at 0.875rem with 0.02em tracking.
- **Primary:** Signal Red fill, black label. At most one per view ("Get in touch", "Send").
- **Hover / Focus:** hover lightens to Hot Signal over 200ms; focus is a 2px red outline at 3px offset. Disabled drops to a slate fill with a muted label and a progress cursor.
- **Ghost:** transparent with a 1px wire-grey frame and white label; hover brightens the frame to white. Used for the résumé download and case-study links.

### Tags and skill chips
- **Tag / badge:** label-type caps in a 1px wire-grey chamfered frame, ink text. The "current" and "live / in use" variants brighten only the frame to ink; the year variant mutes the text. Never red.
- **Skill chip:** 0.875rem sentence-case text in a quieter 1px slate frame, 4px × 12px padding, wrapping in a flex row.

### Status mark
A 16px inline SVG drawn with a 1.25px stroke in `currentColor`, followed by a word. Done: a check path, in ink ("Live", "Certified", "In daily use"). In progress: a dashed circle, in muted ("In progress"). In the desktop rail the mark sits to the right of the word, against the boundary.

### Inputs / Fields
- **Style:** 48px min height, 12px × 16px padding, 1px wire-grey border, 6px chamfer, inherits body font. Inside the ingress, the fill is Carbon.
- **Label:** a caps label above each field (0.75rem, 0.14em).
- **Hover:** border to muted. **Focus:** border and a 2px outline, both red.
- **Messages:** errors in Hot Signal, success in heading white, in a 0.875rem status line under the form.

### Navigation
Sticky, solid Carbon, 64px minimum, with a slate hairline beneath. The 9Dime Cyber logo left. Links are muted Montserrat 500 at 0.875rem, each prefixed by its zone number in Chakra Petch, so the nav is the zone index. Hover and `aria-current` turn the text white and the number red. Contact is the last item, white 600, and from 900px gains a 40px chamfered wire-grey frame. Below 900px, a 44px three-hairline toggle opens a stacked menu; the lines cross into an X over 200ms.

### Zone head (signature)
The unit the whole page is built from: the zone number in the rail (muted Chakra Petch, tabular), a 11px hairline diamond node on the boundary, and the title in the body. When `script.js`'s IntersectionObserver (root margin −35% / −60%) reports the zone being read, the node fills red and the number turns red. Hovering or focusing a nav link outlines its zone's node red, previewing the route. On phones the number moves to the right end of the title line.

### Topology strip (signature)
Three facts in the hero, each a white Chakra Petch figure followed by a muted phrase, marked by a 7px hairline diamond. From 640px they sit on a slate link that runs out of the trust boundary.

### Ingress panel
The Contact zone's body: a Steel panel, 12px chamfer, 24px padding (48px from 900px), max 44rem wide, holding the lede and the form.

### Metrics sheet
Case-study results read as a spec sheet: label left in muted 0.875rem, value right in white Chakra Petch tabular figures, each row between slate hairlines. Two columns from 640px. Paired with a three-column fact strip (role, stack, timeline) framed top and bottom by slate hairlines.

### Lists
Points and checklists share one bullet: a 5px muted hairline diamond, 24px indent, 68ch cap, with `strong` runs in heading white.

## Do's and Don'ts

### Do:
- **Do** build every new section as a numbered zone: number in the rail, diamond node on the boundary, Chakra Petch title in the body.
- **Do** keep red to the active thing: the boundary, the zone being read, the primary action, focus.
- **Do** put black text on red (5.25:1), never white (4.00:1).
- **Do** draw every line at 1px and pick its colour from slate (structure), wire grey (UI edges) or ink (current).
- **Do** chamfer corners with `corner-shape: bevel` and let unsupported browsers fall back to square.
- **Do** carry status as a drawn mark plus a word.
- **Do** keep motion to 200ms state changes on `cubic-bezier(0.2, 0, 0, 1)`, and honour `prefers-reduced-motion`.
- **Do** self-host every font and image; the CSP allows this origin only.

### Don't:
- **Don't** round a corner.
- **Don't** add a shadow, a gradient fill, frosted glass or a second raised surface.
- **Don't** colour tags, badges, headings or status red.
- **Don't** use slate (1.66:1) for any text.
- **Don't** add entrance, reveal or stagger animations.
- **Don't** put a caps label above a heading as an introduction; labels sit beside or on their content.
- **Don't** set prose below 1rem, or use Chakra Petch for running text.
- **Don't** lay proof out as a card grid or centre the hero.

## Open decisions

**Always-on trust boundary vs the Design Standard (awaiting Dom).** The dashed red boundary is visible at rest down the full page (0.7 opacity). The vault's Design Standard reserves the accent for interaction and active state only. The build treats the boundary as the world's defining device; the house standard would call it accent at rest. This is not ruled either way. Until Dom decides, do not extend always-on red to any new element, and do not remove or dim the boundary.
