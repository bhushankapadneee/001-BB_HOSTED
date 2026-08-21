# Final Validation — 2026-08-12

## Passed in the packaging environment
- PHP syntax: 21/21 PHP files pass `php -l`.
- PHP form runtime validation: invalid names, invalid email and invalid phone are rejected with HTTP 422 before database access.
- PHP CSRF endpoint: HTTP 200 and a session-bound token is returned.
- Admin login page: HTTP 200; protected `/admin/` redirects unauthenticated users to login.
- Backend portability: public/API cleaning and Admin max-length validation fall back safely when the optional PHP `mbstring` extension is unavailable.
- Unsafe PHP execution helper scan: 0 matches for `eval`, `shell_exec`, `system`, `passthru`, `proc_open`, `popen`.
- Public App Router pages: 9/9 present.
- Missing local TypeScript imports: 0.
- Missing referenced public assets: 0.
- CSS brace balance: 0.
- TypeScript syntax-class diagnostics (`TS1xxx`) using the available global compiler: 0.
- Obsolete `FormatsCarousel` / `Event Formats` / `Where you'll find Botbruz` source references: 0.
- Old RoboArena image references: 0.
- WhatsApp Community URL occurrences in public source: exactly 1.
- Homepage mobile ecosystem source includes contained `overflow-x:auto` + `scroll-snap-type:x mandatory` behavior.

## Dependency-aware build limitation
A fresh dependency-aware `npm run check` could not be executed in this packaging sandbox because the sandbox registry/cache cannot provide all packages from the protected lockfile (`zod-validation-error-4.0.2.tgz` is not available offline). No dependency or lockfile changes were made to bypass that limitation.

On the Windows development machine, after extracting the final ZIP, run:

```bash
npm ci
npm run check
```

Do not upload to production until that command passes and generates the fresh `out/` directory.

## Enterprise production pass — 2026-08-13
- Baseline visual source: performance-optimized 18 MB build.
- PHP lint: 21/21 PASS.
- CSS structural brace check: PASS.
- TypeScript syntax-class diagnostics (TS1xxx): 0.
- Missing `@/` imports: 0.
- Missing referenced public assets: 0.
- Raster image decode: PASS.
- MP4 probe: PASS.
- Careers Upcoming Event component/reference: removed.
- Careers role-preselected modal source: present.
- Successful-event fallback/database-first slider source: present.
- Navbar breakpoint source: `xl` / 1280px collision-safe transition.
- Full dependency-aware `npm run check`: must be run after `npm ci` on the deployment workstation because sandbox npm dependencies are unavailable.
