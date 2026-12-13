# DEPENDENCIES.md

**Approved runtime dependencies: none.** The site is plain HTML, CSS and vanilla JavaScript,
with no `package.json` and no build step (CONSTRAINTS.md). Adding anything here needs Dom's
explicit yes, recorded with the date and the reason.

| Package | Version | Used for | Approved |
|---|---|---|---|
| — | — | — | — |

## Self-hosted assets (not packages, but third-party)
| Asset | Licence | Where |
|---|---|---|
| Chakra Petch 600 (latin) | SIL OFL 1.1 | `assets/fonts/chakra-petch-600-latin.woff2` |
| Montserrat variable (latin) | SIL OFL 1.1 | `assets/fonts/montserrat-var-latin.woff2` |

## Third-party services
| Service | Used for | Sees |
|---|---|---|
| Formspree | Contact form delivery | Name, email, message |
| Vercel (Hobby) | Hosting | Request logs |
| GoDaddy | DNS / domain | — |

## Tooling (never shipped, never served)
| Tool | Version | Used in |
|---|---|---|
| gitleaks | 8.30.1 (pinned) | CI secret scan |
| actions/checkout | v7 | CI |
| Python 3 (macOS system) | — | `devserver.py`, local only |
| Google Chrome (headless) | — | `build-resume.sh`, local only |
