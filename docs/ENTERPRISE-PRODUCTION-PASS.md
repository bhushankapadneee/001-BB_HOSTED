# Botbruz Enterprise Production Pass

Baseline: `Botbruz-Performance-Optimized-Events-Slider.zip` (the approved ~18 MB visual build).

## Visual contract
- Preserve the approved public UI, typography, content, card proportions and event card design.
- Do not reduce visible section/card sizes simply to reduce archive size.
- Responsive navigation switches to the mobile menu before desktop links collide.

## Runtime performance changes
- Homepage retains one hero video; continuous full-screen Ken Burns resampling was removed.
- Homepage capability cards retain their videos, but card media remains `preload="none"` until a visitor presses Play.
- Capability background motion video was replaced by high-quality poster frames, removing an extra simultaneous video decoder while preserving the blurred background look.
- RoboArena hero background uses a high-quality still under the same frost treatment instead of decoding a second decorative autoplay video.
- Moving partner capsules no longer use live `backdrop-filter`, avoiding repeated expensive paint work during marquee translation.
- Fixed navbar uses an almost-opaque background without full-width live backdrop blur.
- Previous `content-visibility:auto` homepage deferral was removed to avoid scroll-time paint hitches.
- Touch devices suppress hover-only transforms and unnecessary large backdrop filters.

## Reliability / scale changes
- Static frontend remains Apache/CDN-cacheable and does not require Node.js at runtime.
- `_next/static` receives immutable caching; HTML revalidates on deploy; public human-named media uses a one-month cache instead of a permanent immutable cache.
- Brotli is enabled when Hostinger/LiteSpeed exposes it, with gzip fallback.
- Static route rewrite now occurs only when the matching exported `index.html` exists. Unknown old URLs fall through to `404.html` instead of recursive rewrite/HTTP 500.
- Public dynamic content API adds ETag support, HTTP caching and optional APCu micro-caching when the host provides APCu.
- Public content queries are bounded to prevent unbounded payload growth.

## Functional fixes retained
- Careers no longer renders Upcoming Events.
- Clicking an open role opens a role-preselected application modal.
- General application form remains available.
- Successful Event slider remains on Events and uses database content first, with existing delivered-event fallback content when no published database entries are returned.
- Upcoming Events keeps the approved compact reference-style slider.
