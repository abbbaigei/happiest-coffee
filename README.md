# The Happiest Coffee · Parede

A one-page site for **The Happiest Coffee** — specialty coffee & brunch on Rua Vasco da Gama, Parede (Portugal).
The first thing a visitor sees is the **10% welcome coupon** — with a personal code, valid until **31 December 2026**.

Pure static HTML / CSS / JS. No build step, no frameworks, no external CDN calls — fonts and images are served locally, so the page loads the same everywhere (GitHub Pages included).

## What's inside

```
index.html          the page (EN by default, inline PT + 中文 translations via app.js)
styles.css          all styling, paper/blue-ink palette, self-hosted fonts
app.js              i18n, coupon modal, copy-to-clipboard, scroll reveals, mobile nav
404.html            friendly not-found page
assets/fonts/       DM Sans + Fraunces (woff2, latin subset, SIL OFL)
assets/img/         optimised webp photography (CC0)
assets/favicon.svg  the little sun mark
.nojekyll           tells GitHub Pages to serve files as-is
```

## The coupon

- Opens automatically ~0.5 s after the page loads, every visit (`?nocoupon` suppresses it).
- Every visitor gets their own code, shaped `HC-XXXX-XXXX`: minted once with `crypto.getRandomValues`, kept in `localStorage` (`hc-code`), so no two devices share a code and a screenshot never goes stale. Clearing site data issues a fresh one.
- Big `10%`, valid until `31 December 2026`, one tap copies the code.
- Claiming stamps the card, remembers the state in `localStorage` and leaves a floating “10%” button to reopen it.
- Fully keyboard accessible: ESC closes, focus is trapped inside the dialog, close button is reachable.

## Run it locally

```bash
python -m http.server 8765
# then open http://127.0.0.1:8765/
```

## Deploy with GitHub Pages

This repository is deployed straight from `main` (branch root):

1. Push the files to the default branch.
2. Repository → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

The `.nojekyll` file keeps GitHub from running Jekyll over the static assets.

## Credits

- Photography: CC0 / public-domain images via [Openverse](https://openverse.org) (StockSnap, Rawpixel, Wikimedia Commons).
- Type: **DM Sans** and **Fraunces**, both under the SIL Open Font License, subset to latin and self-hosted.

© The Happiest Coffee, Parede.
