# Production Changelog

## Public UI
- Removed Hero transition glow/gradient/filter/stroke layers.
- Added homepage-only subtle glass Navbar background.
- Reduced unnecessary Partner separator strokes.
- Added Contact-only non-clickable WhatsApp Community card.
- Removed Reviews section because the Reviews backend was removed.
- Connected Events page to the single Successful Event Gallery feed.

## Backend/Admin
- Removed Reviews.
- Removed duplicate Successful Events Admin module.
- Upcoming Events now support Draft/Published, poster, event date/time/duration/location/type/registration/featured.
- Public Upcoming Events exclude past dates and sort nearest-first.
- Successful Event Gallery supports completed-event CRUD, cover image and multiple gallery images.
- Job Openings support Open/Closed/Draft plus published state and application deadline.
- Website enquiries store source page and notify the configured delivery email.
- Career applications use candidate name/email/phone/job/experience/skills/cover note/resume.
- Resumes are stored outside the webroot and downloaded only by authenticated Admin users.
- Dashboard counters/navigation updated to the final module set.
- Database credentials and delivery email can be supplied by server environment variables.
