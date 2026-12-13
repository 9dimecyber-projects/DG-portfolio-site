<!-- READ-ONLY for AI agents. Copied from the vault note
     70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/Client Brief.md
     Change the vault note first, then copy it here again. Protected by .claude/settings.json + a hook. -->

# Client Brief: Portfolio Site

Phase 0 of the Vibe Coder Solutions Playbook, from Client Brief Template. **Backfilled 2026-12-11** during the Playbook retrofit from Overview, the repo's `PRODUCT.md` and `docs/PRD.md`, and the 9Dime Cyber Brand Kit. Nothing here is new; each line came from one of those sources. Gaps are listed at the bottom as questions.

**Source of truth.** The repo copy is `docs/CLIENT-BRIEF.md`; Claude Code may read it but never edit it. To change the brief, edit this note first, then copy it into the repo again.

## Client and app
- **Client:** Dominique Gowens (own project, so Dom is client and approver)
- **App name:** Portfolio Site, at portfolio.9dimemedia.com
- **Purpose:** the professional home Dom controls, as opposed to LinkedIn.
- **The single most important outcome:** within ten seconds a visitor understands this is a **senior security and cloud engineer**, can see the depth behind that, and can get in touch or download the résumé.

## Audience
- **Who uses it:** recruiters and hiring managers (primary); prospective clients and professional contacts (secondary). Mixed technical and non-technical. Public and anonymous.
- **Minimum age:** none set (professional audience; nothing age-gated)
- **Where they are:** US, presumed (not stated anywhere; see questions)

## Logo
- **Files:** 9Dime Cyber kit, transparent PNGs only. **No SVG or vector source exists** (kit gap). Header: horizontal lockup (`assets/logo.png`, 429×60). Tab and home-screen icons: 9D monogram.
- **Clear space / minimum size:** not specified by the kit
- **Where it appears:** header, tab icon, iPhone home-screen icon
- **Where it must never appear:** not specified. The signature badge must not be used at favicon size (its detail turns to mush).
- **Brand Kit:** 9Dime Cyber Brand Kit (`75 - Brand Foundry/Brands/9Dime Cyber/`). Approval date: TBD in the kit.

## Colors
Dark only; no light mode (the print stylesheet handles paper).

| Role | Hex | Notes |
|---|---|---|
| Primary / text | `#FFFFFF` White | 21:1 on black |
| Accent | `#FF0000` Accent Red | 5.25:1 on black. Red buttons use **black** labels (white on red is 4.00:1, fails AA) |
| Background | `#000000` Carbon Black | |
| Surface | `#1A1A1A` Steel / Graphite | |
| Borders only | `#333333` Slate Gray | 1.66:1 on black: never text |
| Danger | Not defined | See questions |

## Typography
- **Display:** Chakra Petch 600 · **Body:** Montserrat (variable). Both self-hosted as WOFF2 (the CSP allows no font origins).
- **Licensing:** both are OFL fonts; the kit's "font licences verified" box is still unticked.

## Voice
- Credibility before flourish; plain facts, no inflation; skimmable first, deep on demand.
- **Words and claims to avoid:** testimonials, client logos, client names, pricing, or certifications not yet earned. **Never fabricated.** Not an "aspiring web developer" voice.

## Scope
- **MVP (live):** Hero, About, Projects teasers + case studies page, Experience, Skills, Certifications & education, Contact form, résumé download.
- **Explicitly out of scope:** backend, database, login, build step, dependencies, third-party scripts/fonts/images (only `formspree.io`, for the form). Blog. **Consulting services section, until the 9DimeCyber entity, insurance and contracts exist.**

## References
| App | Likes or dislikes | Why |
|---|---|---|
| — | — | None recorded (see questions) |

## Platforms
- [ ] iOS · [ ] Android · [x] Web (responsive, mobile-first) · [ ] Admin console

## Security and compliance
- **Priority when trade-offs collide:** security and credibility. Nothing may cost the security headers or Lighthouse scores, because the site is itself evidence.
- **Encryption expectations:** TLS 1.3, HSTS preload. Nothing stored at rest.
- **Privacy laws:** the form collects name, email and message (via Formspree) → a **privacy policy is required** and doesn't exist yet.
- **Age rating:** n/a
- **Privacy policy link:** none yet
- **Security tier (Playbook Phase 4):** 1 · Standard

## Budget and hosting
- **Monthly budget while building and at launch:** $0. Vercel Hobby (allowed while personal and non-commercial).
- **Domain:** `9dimemedia.com`, GoDaddy, Dom's account, expires **2027-03-14**.
- **Hosting:** Vercel vs Cloudflare Pages is undecided. Advertising consulting here would force the move (Hobby forbids commercial use).
- **Account owner:** Dom (GitHub `9dimecyber-projects`, Vercel, GoDaddy, Formspree).

## Approvals
- **Who signs off:** Dom
- **Revision rounds:** n/a (own project)
- **How:** review via `./dev.sh` on desktop and phone → Dom runs `./deploy.sh`

## Open questions for the client
- [ ] Danger / error colour: keep red for errors too, or define a separate one?
- [ ] Audience location: US only? (Decides which privacy wording the policy needs.)
- [ ] Logo clear space, minimum size and "never" rules: get them from the designer with the SVG?
- [ ] Reference sites you like or dislike, with the reason for each?
- [ ] Privacy policy: wording and approval (task in the repo's TASKS.md).
