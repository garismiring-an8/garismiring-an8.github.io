# GarisMiring-an8 Showcase Website

Static product showcase for the **GarisMiring-an8** `.ass` subtitle & Indonesian translation suite, built with plain HTML, CSS, and vanilla JavaScript (zero build step).

## Structure

- `index.html` — Landing page, product suite, feature highlights, and interactive `.ass` demo
- `styles.css` — Dark-charcoal (`#0C0C0B` / `#141413`) + `#F3E04B` yellow theme
- `app.js` — Hero ASS preview tabs, demo view switcher, copy-to-clipboard, mobile menu, and scroll reveal
- `assets/logo.png` — GarisMiring-an8 brand mark

## Deploy to GitHub Pages

1. Push the `garismiring-an8/` directory to your GitHub repository (or use it as the root of a dedicated `garismiring-an8` repository).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose your branch (e.g. `main`) and folder (`/` if dedicated repo, or `/docs` if placed under `docs/`), then click **Save**.
5. All asset references (`./assets/logo.png`, `./styles.css`, `./app.js`) use relative paths so the site works on both root domains and repository subpaths.

## Local Preview

Open `index.html` directly or serve locally:

```bash
npx serve garismiring-an8
```
