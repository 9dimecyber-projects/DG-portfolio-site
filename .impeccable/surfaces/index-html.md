---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["projects.html"]
---

# Surface brief — index.html (+ projects.html)

Scope: full restyle of the portfolio home and projects page to the 9Dime Cyber brand. Visitor mode: **Persuade**. Audience: recruiters and hiring managers vetting a senior security & cloud engineer. Action: download résumé / get in touch. Proof: real experience, the M365 10k migration, certifications, two case studies. Constraints: restyle only, with the same copy and sections; static HTML/CSS/JS; strict CSP (self-hosted fonts); keep Lighthouse 100.

## Direction contract

THESIS: The page is the engineer's own network diagram. A narrow metadata rail and the content column are split by one dashed red trust boundary; every section is a numbered zone attached to it. It refuses the category default: a centred dark hero, a card grid, and neon-terminal hacker styling.

OWN-WORLD: Carbon #000 ground, Steel #1A1A1A reserved for the ingress (the Contact panel) and inputs, ink #F2F2F2, muted #A8A8A8, and #333 hairlines at ONE weight (1px). Red #FF0000 is reserved for the trust boundary, the active zone node, the primary action and focus. Chakra Petch 600 (chamfered, matching the wordmark) for display and numerals; Montserrat for body and wide-tracked caps labels. Corners are chamfered, never rounded. Status is a mark: ✓ earned, ◌ in progress.

STORY: Within ten seconds the visitor reads "senior security & cloud engineer, 13 years, NIBS lead." The rail shows at a glance that the estate is real: hybrid AWS, M365, on-prem. They scroll the zones, and the active node tracks their position. They leave with the résumé or through the contact form.

FIRST VIEWPORT: Nav with the Cyber logo and a zone index (01–05) plus Contact. Hero left ~60% holds the ZONE 00 · CORE label, the name in Chakra Petch at clamp(2.75rem, 7vw, 5.5rem), the red-free title line, the lede, and the primary "Get in touch" (red, black label) plus "Download résumé". The hero is zone 00 on the rail | boundary | body grid: the name is the core node the boundary starts from. The headshot sits right of the text with a location caption (the "OPERATOR" label was dropped: a role label on a photo reads as a kicker, and the location is the truthful caption). Beneath sits a topology strip: three real nodes (13 yrs · 10,000+ → M365 · AWS / M365 / on-prem) joined by hairlines to the core.

FORM: Network Topology — the direction the roll assigned (seed key 006907fd, ASSIGNED INDEX 7 of the grounded list, kind: assigned). Slot 7 originally held a "classified dossier" candidate that failed on truth (implied a security clearance), so it was replaced with Network Topology before building, and this was disclosed to the user; the user then picked it on the decision page. Signature interaction: scroll-spy fills the current zone's boundary node red, and hovering or focusing a nav link outlines its zone's node. Motion is only 200ms state changes; there are no entrances.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Raises (from declined challengers)
- automata: red reserved for the one active thing
- ikebana: asymmetry with charged empty zones
- loteria: every zone numbered and named together
- cutting-bench: state as a mark (✓/◌), not a hue
- algorave: hover previews the route before navigation
- menhera: one line weight everywhere

## Unresolved
- Hosting move (Vercel → Cloudflare Pages) is undecided and outside this surface.
