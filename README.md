# DPI / PPI Calculator

Live site: **https://allanhal.github.io/dpi-ppi-calculator/**

A single-page calculator for display pixel density (remake of [sven.de/dpi](https://www.sven.de/dpi)), restricted to the 10 most used resolutions.

## Features

- **PPI calculator** — pixels per inch, dot pitch, megapixels, aspect ratio, display size and area, from resolution + diagonal (inches or cm).
- **Top-10 resolution presets** — usage shares from the [Steam Hardware Survey](https://store.steampowered.com/hwsurvey), dot color = resulting PPI.
- **Device-aware sharpness verdict** — thresholds adapt to phone / tablet / monitor / TV viewing distances.
- **Compare two screens** — side-by-side PPI + verdict, sharper screen highlighted.
- **Print resolution (DPI)** — size → required pixels, or pixels → printable size, with quality verdict.
- **"My screen" auto-detect**, shareable `#w,h,diag` links, light/dark theme (persisted).

## Deploying

The site is served from the `gh-pages` branch (GitHub Pages, root path). After changing `index.html` on `main`:

```bash
git add index.html
git commit -m "update site"
git push origin main
git push origin main:gh-pages   # publish to GitHub Pages
```

## Notes

- `original.html` is kept in the repo as the reference source of the original calculator.
- Analytics: a [GoatCounter](https://www.goatcounter.com) script is included with site code `allanhal-dpi`. It only starts tracking once the site code is activated at `https://www.goatcounter.com/code/allanhal-dpi` (free account required).
- `test.js` (local, git-ignored) executes the page script against a mocked DOM and asserts the calculator/print/compare logic. Run with `node test.js`.