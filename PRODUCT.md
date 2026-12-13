# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: recruiters and hiring managers** (confirmed 2026-09-25). Typically someone who has
Dominique's name from a résumé, referral or LinkedIn and is checking him out before an
interview or a call. They are mixed technical and non-technical, so the site cannot assume a
security audience. They skim first and read depth only once they are convinced it's worth it.

Secondary: prospective clients and professional contacts arriving the same way.

## Product Purpose

It is the professional home that Dominique Gowens controls, as opposed to LinkedIn.
**Success:** within ten seconds a visitor understands that this is a **senior security and
cloud engineer**, can see the depth behind that, and can get in touch or download the résumé.

## Positioning

A senior security practitioner who also builds. It is **not** an aspiring web developer's
learning showcase. The difference from a generic portfolio is real, shipped evidence: the site
documents its own security gate (headers, TLS, Lighthouse) and the engineering behind its case
studies.

## Operating Context

- Visitors arrive from a résumé link, LinkedIn, email signature, or a name search.
- The résumé PDF is a primary artifact. It is generated from `resume.html` by `build-resume.sh`.
- Brand: **9Dime Cyber** (switched from 9Dime Media 2026-09-25). 9DimeCyber is also the
  name of Dominique's consulting practice for small NC law firms, but **the site does not
  advertise consulting services yet**. The entity, insurance and contracts are not in place.
  That is a deliberate later addition, not an omission to fix.

## Capabilities and Constraints

- Sections: Hero, About, Projects (teasers → `projects.html` case studies), Experience,
  Skills, Certifications & education, Contact form, résumé download.
- **Static only:** plain HTML, CSS and vanilla JS. No framework, no build step, no backend,
  no database, no analytics.
- **Strict CSP** in `vercel.json`: `default-src 'self'`. Fonts, scripts, styles and images
  must be **self-hosted**. The only external origin is `https://formspree.io` for the
  contact form.
- Current bar to keep: Lighthouse 100/100/100/100, securityheaders A, TLS 1.3.
- Deploy is gated: `./dev.sh` → Dom reviews desktop + phone → `./deploy.sh`.
  Hosting may move from Vercel to Cloudflare Pages (undecided).
- Redesign scope (2026-09-25): **restyle only.** Keep the sections, copy, facts and function.

## Brand Commitments

- **9Dime Cyber brand kit** (vault: `75 - Brand Foundry/Brands/9Dime Cyber/`). It has an angular
  custom "9DIME" wordmark, wide-tracked red "CYBER" set in **Montserrat**, and a 9D monogram.
- Palette from the kit: White `#FFFFFF`, Accent Red `#FF0000`, Carbon Black `#000000`,
  Steel/Graphite `#1A1A1A`, Slate Gray `#333333`.
- Brand attributes: Modern · Secure · Precise · Tech-forward · Premium.
- Brand idea: "Protect what powers tomorrow."
- Measured facts: white on red is 4.00:1 (fails AA for normal text), black on red is 5.25:1,
  and Slate Gray on black is 1.66:1 (never use it for text).

## Evidence on Hand

- Headshot: `assets/dominique.jpg`.
- Résumé: `resume.html` → `assets/resume.pdf`.
- Real facts in the copy: about 13 years in IT, Lead Security Engineer at the National
  Institute of Building Sciences, 11 years at Hendrick before that, and an M365 migration for
  10,000+ users. AZ-900 is earned; AWS and Security+ are in progress.
- Two case studies: this Portfolio Site, and the Personal Knowledge Vault
  (`second-brain-starter`).
- **Absent, never fabricate:** testimonials, client logos, client names, pricing, and
  certifications not yet earned.

## Product Principles

1. Credibility before flourish. Every visual choice has to make a senior engineer more
   believable, not less.
2. The site is itself evidence. Its security posture and performance are part of the pitch,
   so no design choice may cost the security headers or the Lighthouse scores.
3. Skimmable first, deep on demand. The ten-second read sits up top and the proof sits
   underneath.
4. Plain facts, no inflation. Only earned credentials and shipped work.

## Accessibility & Inclusion

WCAG 2.2 AA: 4.5:1 body text, visible focus, keyboard-complete, 44px touch targets, and
`prefers-reduced-motion` honoured. A print stylesheet exists for paper.
