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

## Version 4 — Shake to see a magic
Only the final scene is modified. The original ending artwork remains in place. The new `src/MagicEnding.js` component preloads `public/art/magic.webp`, detects two distinct strong motion peaks while the ending is visible, and shows a full-viewport portrait with Rajdeep at the top left and Jaya at the bottom right. The reveal has a 1.2-second entrance, 10-second hold, and 0.85-second return. It restores the original scroll position, supports replay, and does not interrupt background music. An optional original chime plays if music is enabled and the browser allows it. The prompt is also a tap-to-reveal fallback. On iOS, the first tap may request motion access; if granted, shake or tap again. If denied, tap reveals the image instead. Desktop users can tap/click, and Escape dismisses the reveal early. Reduced-motion preferences are respected. The portrait is an illustrative couple, not an image of the actual people.

For real motion detection, host the website over HTTPS (localhost may also be permitted). Testing through an ordinary HTTP local-network IP may allow only the tap fallback. Sensor support and sensitivity vary between devices. Test on a physical Android phone and iPhone before sharing. The image is local and optimized as WebP. To replace it later, use `public/art/magic.webp`.

Version 4 validation: Node syntax checks; offline Chromium mobile preview with the available React 16 runtime and preview-only compatibility wrappers, simulated motion and granted/denied permission events. Verified the full 10-second hold, automatic return, replay, weak motion and off-section gating, names, scroll restoration, controls, and 320px reduced-motion fallback. The exact React 18/Vite production build, physical motion sensors and live Google Fonts were not tested in this environment.
