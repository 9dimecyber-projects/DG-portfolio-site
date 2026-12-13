# DESIGN_SYSTEM.md

**The design system is `/DESIGN.md`** — colours, type, layout, elevation, shapes, every
component and the do/don't rules, maintained by the Impeccable design tooling, with tokens as
CSS custom properties in `style.css`. Don't restate it here.

This file adds only the two things the Docs Contract requires that `/DESIGN.md` doesn't
record as a list.

## 8b. States

| State | Where | Looks like / says |
|---|---|---|
| **Loading** | Contact form only | Button disabled, label "Sending…" |
| **Empty** | — | None: all content is static |
| **Error — server** | Contact form note | "Something went wrong sending that. Please try again." Input kept |
| **Error — network** | Contact form note | "Couldn't reach the server. Check your connection and try again." Input kept |
| **Success** | Contact form note | "Thanks — message sent. I'll get back to you." Form cleared |
| **Disabled** | Submit button while sending | Native disabled state |

Notes are written with `textContent` and carry `data-state="ok|error"` for styling.

## 9. Accessibility floor

WCAG 2.2 AA, per `/PRODUCT.md`:

- [x] 4.5:1 body text — measured; Slate Gray on black (1.66:1) is never used for text
- [x] Visible focus states; keyboard-complete
- [x] Touch targets ≥ 44×44px
- [x] `prefers-reduced-motion` honoured
- [x] Real `<label>`s on form fields
- [x] Print stylesheet

## 10. Extending this

Add the token to `style.css` and record it in `/DESIGN.md` first, then use it.
