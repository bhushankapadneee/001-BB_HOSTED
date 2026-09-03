# Botbruz Architecture

## Frontend
Next.js 16 App Router with static export (`output: "export"`, trailing slashes, unoptimized static images). Public pages are organized by route; shared visual primitives live under `src/components`, and dynamic PHP content is fetched by `src/hooks/useContent.ts`.

## Backend
PHP/PDO remains under `public/api` and `public/admin`. Shared server configuration/database helpers live in `public/config`.

### Public APIs
- `GET /api/csrf.php`
- `POST /api/enquiry.php`
- `POST /api/career-application.php`
- `GET /api/content.php?type=upcoming-events`
- `GET /api/content.php?type=successful-events`
- `GET /api/content.php?type=job-openings`

Reviews were removed completely from the public content API.

## Admin
The Admin reuses the same database and PHP session architecture. All Admin pages call `require_admin()`. Admin CSRF is separate from public form CSRF and uses SameSite Strict sessions.

Final modules:
1. Dashboard
2. Upcoming Events
3. Successful Event Gallery
4. Job Openings
5. Website Enquiries
6. Career Applications
7. Secure Resume Download
8. Logout

## Data ownership
- `upcoming_events` → public Upcoming Events feed.
- `successful_events` + `successful_event_images` → public Successful Event Gallery.
- `job_openings` → Careers page.
- `enquiries` → Admin inbox + server notification email.
- `career_applications` → Admin recruitment inbox + secure resume storage + server notification email.

## Resume security
Resumes are stored outside the public webroot in `private-uploads/`. Stored filenames are cryptographically random. Downloads are available only via authenticated `/admin/download-resume.php`, which validates the DB record, basename, real path, extension and MIME type before streaming the file.
