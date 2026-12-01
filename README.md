# Rajdeep Weds Jaya

A single-page React 18 + Vite wedding invitation. The remaining couple and floral illustrations and the original short instrumental loop are included locally. Google Fonts are optional; system fonts are used if unavailable.

## Run locally
Install Node.js 18+ (Node 20 or 22 recommended). Open this folder in VS Code, then run:

```sh
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173). To create a production build: `npm run build`. To preview a build: `npm run preview`.

## Edit wedding details
- `src/details.js`: couple names, event dates, times, venues, overall venue, map link, countdown target and music filename.
- `src/style.css`: your Peony Pink palette, mobile-first celebration cards, typography and animations.
- `public/art/`: remaining editable SVG illustrations (no SVGs in the celebration cards).
- `public/music.mp3`: original instrumental demo. Replace with your chosen licensed track, keeping the filename, or update `music` in details.js.
- If the browser blocks autoplay, music starts on the first guest interaction. The top-right button pauses and resumes it.

## Confirm before sharing
- Mehendi was supplied as Thursday, 11 December 2026. 11 December is Friday. The current version uses Friday 11 December; confirm or change the date to Thursday 10 December.
- Ceremony times and venues have not been supplied. Blank values are omitted, and the venue section appears once a venue is entered. Add a map URL to enable Get Directions.
- The countdown is to midnight IST at the beginning of 12 December, not a confirmed wedding ceremony time.
- The date reveal displays the confirmed wedding day (12 December 2026). If the wedding day changes, update the date text in App.js and countdownTarget/date in details.js.

## Version 2 changes
- Your supplied Peony Pink CSS and light-only HTML settings are retained.
- The date reveal is embedded in Two Hearts, One Journey.
- Six separate ceremony sections are replaced with six compact cards. Their original descriptions and dates are retained; ceremony SVG artwork is removed.
- Bodoni Moda is used for numerical typography, with Georgia as a fallback when Google Fonts is unavailable.
- Cards animate as they enter the mobile viewport and move subtly with scrolling. Reduced-motion preferences are respected.

## Validation
JavaScript syntax checked with Node. A local Chromium preview using the available React 16 runtime (with a preview-only wrapper for React.Fragment) verified all six cards, the integrated reveal open/close, scroll-driven card depth, zero SVG/image elements within the celebration section, and no horizontal overflow at widths 320, 390, 430, 768 and 1280 pixels. Google Fonts were disabled in the offline preview. The exact React 18/Vite production build and physical-device testing have not been performed here.
