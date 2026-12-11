# ARCHITECTURE.md

The vault note `Projects/Portfolio Site/Architecture & Workflow.md` has the long-form,
teaching version (deployment workflow, asset pipeline). This file is the working reference.

## 1. Stack

| Layer | Choice | Why |
|---|---|---|
| Pages | Plain HTML (`index.html`, `projects.html`, `resume.html`) | Nothing to build, nothing to break |
| Styling | One stylesheet, `style.css` | Tokens are CSS custom properties — see `/DESIGN.md` |
| Behaviour | Vanilla JS, `script.js` | Mobile menu, scroll-spy, contact form |
| Contact form | Formspree (`formspree.io/f/mwlelvak`) | A static site can't send email |
| Hosting | Vercel (Hobby) via GitHub `main` | A push **is** a deploy |
| DNS | GoDaddy, CNAME → Vercel | |

**There is no backend, no database, no login, no build step, no analytics.**

## 2. Request lifecycle

Browser requests the domain → GoDaddy DNS → Vercel edge serves the static files over TLS 1.3
with eight security headers from `vercel.json` → the browser renders. The only outbound call
is the contact form's `POST` to Formspree.

## 2b. Architecture map — REQUIRED

```mermaid
flowchart TB
    V(["👤 Visitor"])

    subgraph untrusted["⚠️ UNTRUSTED — the visitor's browser"]
        B["<b>Browser</b><br/>index.html · style.css · script.js<br/>validation here is courtesy only"]
    end

    subgraph edge["Vercel edge — static files, no code runs"]
        CDN["<b>Vercel CDN</b><br/>TLS 1.3 · HSTS · strict CSP<br/>8 headers from vercel.json"]
    end

    subgraph third["Third party — trusted to validate"]
        FS["<b>Formspree</b><br/>server-side validation · honeypot"]
    end

    MAIL(["📧 Dom's inbox"])
    NONE["<i>No server · no database · no login<br/>no secrets exist anywhere</i>"]

    V --> B
    B -->|"HTTPS GET"| CDN
    CDN -->|"static files"| B
    B -->|"HTTPS POST · name, email, message"| FS
    FS -->|"email"| MAIL
```

## 3. The trust boundary

Everything in the browser is untrusted, including the form's own validation. The only place
input is checked for real is Formspree's server. **There are no secrets in this project** —
the Formspree form ID in the `action` attribute is public by design. The CSP is the safety
net: even an injected script can't run or send data anywhere except `self` and
`formspree.io`.

## 4. Folder structure

```
/                   index.html · projects.html · resume.html · script.js · style.css
/assets/            images, fonts (self-hosted), resume.pdf
/docs/              these docs (never served — .vercelignore): AGENTS (start here), CLIENT-BRIEF
                    (read-only), PRD, ARCHITECTURE, DESIGN_SYSTEM, CONSTRAINTS, DECISIONS,
                    DEPENDENCIES, TASKS, HANDOVER, MENTAL-MODEL, BUGS, RUNBOOK
vercel.json         security headers + CSP
dev.sh · devserver.py   local review server that applies the real headers
deploy.sh · rollback.sh deploy gate and rollback (never served)
build-resume.sh     resume.html → assets/resume.pdf
PRODUCT.md · DESIGN.md · .impeccable/   Impeccable design tooling (never served)
```

## 5. Module boundaries

One script, organised in numbered sections. **Dependency rules:**

- No dependencies, no package.json, no build step — adding one needs Dom's explicit yes
- No external origin may be added without changing the CSP deliberately in `vercel.json`
- No inline `<script>` or `style=` — the CSP blocks them

## 6. Background jobs

None.

## 7. Environment variables

None. Nothing is secret.

## 7b. Failure scenarios

| If this fails… | The visitor sees | The system does |
|---|---|---|
| Formspree is down or returns an error | "Something went wrong sending that. Please try again." Input kept | Nothing else; message not delivered |
| The visitor is offline | "Couldn't reach the server. Check your connection and try again." | — |
| Vercel is down | Site unreachable | Static files still in GitHub; redeploy or move host |
| `resume.pdf` missing | 404 on download | Caught at review — `build-resume.sh` regenerates it |
| A CSP change blocks the form | Form silently fails (CSP refusals log, they don't throw) | Caught by reviewing through `./dev.sh`, which sends the real headers |

No database. No session. No third party apart from Formspree.

## 8. Known trade-offs

- **Formspree over a serverless function:** zero code and zero secrets, at the cost of a third
  party seeing messages. Revisit if volume or privacy needs change.
- **Vercel Hobby:** fine while the site is personal and non-commercial. If consulting services
  are ever advertised here, Hobby's no-commercial-use rule means moving (Cloudflare Pages).
