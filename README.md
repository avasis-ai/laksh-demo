# Laksh — marketing / demo landing page

Static, self-contained marketing page for **Laksh** (CelesticLabs Pvt. Ltd.) —
a real-time, navigable AI world model for UAV / drone defence operations, built
on the Reactor LingBot generative world model.

Near-monochrome tactical GCS design language (tokens lifted from the Laksh
source app). No build step, no framework, no dependencies.

## Run

```bash
python3 -m http.server 4178
```

Then open <http://localhost:4178>. (Or `npx serve -l 4178`.)

## Files

- `index.html` — page structure (command bar, hero, overview, theatres, performance, access, footer)
- `styles.css` — the monochrome tactical design system
- `app.js` — builds the mission-theatre gallery and stamps the footer year (no network/auth)
- `assets/` — generated mission seed frames + `manifest.json`

All theatres are FICTIONAL / representational training worlds for an AI
world-model demo. No live API key, no auth, no deployment.
