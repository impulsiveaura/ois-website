# Orbital Industrial Systems — Website

Premium static marketing site for **Orbital Industrial Systems Ltd (OIS)**.
Pure HTML / CSS / JS — **no build step, no framework, no dependencies**. Ready for GitHub Pages as-is.

Design: monochrome + metallic, cinematic dark hero with a custom "orbital" signature, minimal glassy
system cards. Deliberately **teaser-level** — it showcases all ten systems without exposing copyable detail.

## Pages

```
index.html      Home — hero, portfolio (5 divisions), approach, CTA
systems.html    The showcase — all ten systems grouped into five divisions
about.html      Positioning, principles, founder, company facts
contact.html    Locations & company registration (informational)

Product pages (minimal, one per system):
  sentinel.html  cna.html  awg.html  nirmol.html  paw.html
  azollatech.html  cleanair.html  sbru.html  biochain.html  mycochain.html

assets/css/styles.css   Design system (Space Grotesk + Inter, monochrome/metallic)
assets/js/main.js       Mobile nav, scroll reveals
assets/brand/           Logo kit — mark.svg, logo-lockup(.svg / -dark.svg), favicon.svg
```

Header, footer and logo are identical on every page.

## The logo

`assets/brand/` holds the custom orbital mark (a machined metallic sphere with an orbit ring and node):
- `mark.svg` — the symbol on its own (works on light or dark)
- `logo-lockup.svg` — mark + wordmark for **dark** backgrounds
- `logo-lockup-dark.svg` — mark + wordmark for **light** backgrounds
- `favicon.svg` — browser-tab icon

## Preview locally

```bash
cd orbital-ois-website
python3 -m http.server 8000     # open http://localhost:8000
```

---

## Deploy — Option A: GitHub Pages (free, recommended)

**Browser upload (no command line):**
1. Sign in at github.com, create a new **public** repo, e.g. `ois-website`.
2. **Add file -> Upload files**, drag in **everything, keeping folders** (including `assets`). Commit.
3. **Settings -> Pages**.
4. **Source -> Deploy from a branch**.
5. Branch **`main`**, folder **`/ (root)`** -> **Save**.
6. After ~1 minute your URL appears: `https://<username>.github.io/ois-website/`

**With git:**
```bash
cd orbital-ois-website
git init && git add . && git commit -m "OIS website"
git branch -M main
git remote add origin https://github.com/<username>/ois-website.git
git push -u origin main
# then steps 3-5 in the repo Settings
```

**Custom domain (orbsys.co.uk):** Settings -> Pages -> Custom domain, then add the DNS records GitHub shows at your registrar.

## Deploy — Option B: Netlify Drop (fastest)

Go to **app.netlify.com/drop** and drag the whole `orbital-ois-website` folder onto the page. Live in seconds.

---

## Before going live

- **Contact page:** purely informational — London & Dhaka offices plus company registration. No email, form, or contact action, since the site is for people who already have your details.
- **Dhaka address:** placeholder on `contact.html` and the footer — replace when confirmed.
- **Editing text:** each page is plain HTML — edit the words between the tags. Header/footer/logo repeat on every page, so change those in all files.

## On detail & IP

This site is intentionally **minimal**. Specs, build details, financials, patent drawings and NDA material are **not published** — each system shows only a name, category and one-line hook, with an invitation to learn more privately. Coherence AI, BioChain and MycoChain are presented honestly as **research**. Keep it this way unless your IP adviser clears specific detail for publication.
