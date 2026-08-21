# Botbruz Performance Optimization Pass

This pass keeps the approved site structure, routes, backend/admin contracts and public content while reducing runtime media cost and improving the Events presentation.

## Runtime performance changes

- Re-encoded the homepage hero video for web playback with fast-start MP4 packaging, 24 fps and a lighter bitrate.
- Re-encoded the three homepage ecosystem videos from high-bitrate/high-frame-rate media to 30 fps web versions.
- Deferred the below-the-fold ecosystem background video until the section approaches the viewport.
- Changed ecosystem card videos to `preload="none"`; they load when the user chooses to play them.
- Removed the page-wide universal transition rule so every DOM element no longer participates in animated style changes.
- Added `content-visibility: auto` to heavy below-the-fold sections with an intrinsic-size fallback.
- Added Google Fonts preconnect hints.
- Expanded Apache caching for images, video, fonts, CSS and JS and enabled DEFLATE compression where Hostinger exposes the module.
- Re-encoded oversized JPEG photography to web-appropriate dimensions/quality while preserving filenames and references.

## Upcoming Events

- Replaced the oversized full-width event card with a compact reference-style horizontal card.
- Layout: image on the left, event copy/meta in the centre, dashed date panel on the right.
- Preserves API-driven title, description, image, date, time, duration, location, registration URL and full-description details.
- Desktop/tablet use arrow controls plus swipe/trackpad scrolling.
- Mobile uses horizontal swipe + scroll snap and hides arrow controls.

## Verification performed in the packaging environment

- CSS brace balance: PASS
- TypeScript syntax-class diagnostics (TS1xxx): 0
- Full dependency-aware TypeScript/build: not performed because node_modules are not supplied in the source ZIP.
- PHP syntax: PASS for all 21 PHP files.
- Raster image decode verification: PASS.
- Optimized MP4 decode verification: PASS.
- Archive integrity: run at packaging time.

After extraction on the development PC run:

```cmd
npm ci
npm run check
```

Then upload the freshly generated `out` files plus the required PHP/admin/config deployment files as in the existing Hostinger guide.
