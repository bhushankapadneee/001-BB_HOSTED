# Botbruz Hostinger Deployment

## Build
On your Windows PC from the project root:

```bash
npm ci
npm run check
```

The production export is created in `out/`.

## Hostinger files
Upload the **contents of `out/`** to the domain `public_html` directory. The static export includes the Next.js pages plus `public/api`, `public/admin`, `.htaccess`, config templates and public upload folders.

Create a private directory one level above the public web root for resumes:

```text
.../public_html/
.../private-uploads/
```

The PHP career endpoint stores randomized PDF/DOC/DOCX resumes in that private directory. Do not place resumes inside `public_html/uploads`.

## Database
For a fresh website, import:

```text
database/schema.sql
```

For an existing older Botbruz database, back it up first and review/run:

```text
database/migrate-from-previous.sql
```

## Environment / server configuration
Preferred server environment variables:

```text
BOTBRUZ_SITE_URL=https://botbruz.in
BOTBRUZ_DELIVERY_EMAIL=bhushankapadne002@gmail.com
BOTBRUZ_MAIL_FROM=no-reply@botbruz.in
BOTBRUZ_DB_HOST=...
BOTBRUZ_DB_PORT=3306
BOTBRUZ_DB_NAME=...
BOTBRUZ_DB_USER=...
BOTBRUZ_DB_PASSWORD=...
```

If Hostinger does not expose environment variables conveniently, copy `public/config/database.example.php` to `public/config/database.php`, add the Hostinger MySQL credentials, and keep that file server-only.

## First administrator
After the database is configured, open:

```text
https://botbruz.in/admin/install.php
```

Create the first administrator, verify `/admin/` login, then delete or rename `admin/install.php` on the live server.

## Final Admin modules
- Dashboard
- Upcoming Events
- Successful Event Gallery
- Job Openings
- Website Enquiries
- Career Applications
- Secure Resume Download
- Logout

There is no Reviews module and no duplicate Successful Events module.

## Public content rules
- Upcoming Events: only `Published` events with `start_date >= today`, nearest date first.
- Successful Event Gallery: only `Published` completed events.
- Careers: only `is_published = 1`, `Open` jobs, with no expired application deadline.
- Enquiries and career applications are saved to MySQL and server-side notifications are sent to `BOTBRUZ_DELIVERY_EMAIL`.

## Live verification
After upload, test:

```text
/
/about/
/roboarena/
/edutech/
/automation-solutions/
/store/ (redirects to /automation-solutions/)
/events/
/careers/
/contact/
/privacy-policy/
/admin/
/api/csrf.php
/robots.txt
/sitemap.xml
```

Then test one non-production enquiry/application flow using your own test data and remove the test records afterward.

## Final form/event migration (2026-08-12)
The final public forms store First Name and Last Name separately. For an existing database, run the current `database/migrate-from-previous.sql` before accepting new submissions. The same migration also inserts the four former Event Formats cards into the single Successful Event Gallery source using unique slugs.

The Contact-page WhatsApp card uses the public community URL directly in the frontend; database/email credentials remain server-side only.
