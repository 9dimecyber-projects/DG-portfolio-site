# Portfolio Site — Dominique Gowens

Static personal site. No build step, no dependencies.

## Run locally
```bash
python3 -m http.server 3000
```
Then open http://localhost:3000

## Files
| File | Purpose |
|---|---|
| `index.html` | Structure and content |
| `style.css`  | Presentation — mobile-first, widened with media queries |
| `script.js`  | Nav toggle, footer year, contact-form submit |
| `assets/`    | Resume PDF and images |

## Outstanding before deploy
- [ ] Replace `FORM_ENDPOINT` in `index.html` with the real Formspree URL
- [ ] Real social profile URLs in the footer
- [ ] Generate `assets/resume.pdf`
- [ ] `vercel.json` with security headers (CSP, HSTS, X-Frame-Options)
- [ ] Run the Security Standard pre-deploy gate

Notes, spec and change record live in the vault at
`70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/`
