# MENTAL-MODEL.md

How the whole site works, in plain English. Updated after each phase.

**What it is.** Three web pages (`index.html`, `projects.html`, `resume.html`), one stylesheet,
one small script, and some images and fonts. There is no server code, no database and no login.
The files are the website.

**How a visit works.** A visitor types portfolio.9dimemedia.com. GoDaddy's DNS points that name
at Vercel. Vercel sends the files over an encrypted connection (TLS 1.3), along with eight
security headers from `vercel.json`. The most important header is the Content Security Policy:
it tells the browser to run only scripts, styles, fonts and images from this site, and to talk
to no other site except Formspree. Even if someone managed to inject code, the browser would
refuse to run it.

**How a message reaches Dom.** The contact form sends the name, email and message straight from
the visitor's browser to Formspree, which checks it, filters bots (the hidden "honeypot" field),
and emails it to Dom. The site itself never sees or stores it.

**How a change goes live.** Edit locally → `./dev.sh` to look at it on desktop and phone → Dom
approves → `./deploy.sh` pushes to GitHub. Vercel notices the push and publishes within a
minute. Each release gets a tag (v1, v2…), so `./rollback.sh` can always put an earlier one back.

**What keeps it honest.** `.vercelignore` stops internal files (scripts, docs) being published.
CI on GitHub scans for secrets, checks the house rules, and checks the live site daily. The
`.claude/` settings and hooks stop an AI agent from pushing, installing packages, or editing the
client brief.

**Where the reasoning lives.** Why things are this way: `DECISIONS.md`. What's next: `TASKS.md`.
Where things stand: `HANDOVER.md`. The long-form teaching version is the vault note
`Projects/Portfolio Site/Architecture & Workflow.md`.
