# Final Change Inventory — 2026-08-12


## Modified
- `HOSTINGER-DEPLOYMENT.md`
- `database/migrate-from-previous.sql`
- `database/schema.sql`
- `docs/FINAL-CHANGE-INVENTORY.md`
- `docs/FINAL-VALIDATION.md`
- `public/admin/_core/entity-controller.php`
- `public/admin/career-applications.php`
- `public/admin/enquiries.php`
- `public/api/_core/bootstrap.php`
- `public/api/career-application.php`
- `public/api/enquiry.php`
- `src/app/_components/home/Hero.tsx`
- `src/app/careers/_components/CareerApplicationForm.tsx`
- `src/app/contact/_components/WhatsAppCommunityCard.module.css`
- `src/app/contact/_components/WhatsAppCommunityCard.tsx`
- `src/app/contact/page.tsx`
- `src/app/edutech/page.tsx`
- `src/app/events/_components/SuccessfulEventsSection.tsx`
- `src/app/events/page.tsx`
- `src/app/roboarena/_components/RoboArenaExperienceSlider.tsx`
- `src/components/forms/ContactForm.tsx`
- `src/components/layout/Navbar.tsx`
- `src/styles/globals.css`

## Added
- `public/roboarena/2-robodog-new.png` — exact uploaded Robot Dog image
- `public/roboarena/4-humanoid-new.jpg` — exact uploaded Humanoid image

## Removed
- `public/roboarena/2-robodog.jpg`
- `public/roboarena/4-humanoid.jpg`
- `src/app/events/_components/FormatsCarousel.tsx`

## Behavior summary
- Homepage Navbar is transparent only at the exact top of `/`; every scrolled state and every subpage uses the existing white Navbar surface. The original colored `/botbruz-logo.svg` is rendered everywhere.
- Homepage ecosystem video cards become a contained horizontal swipe/snap carousel at mobile widths.
- Contact and Careers forms expose First Name + Last Name and validate names, email and international-friendly phone input on both client and server.
- EduTech primary CTA is `Explore Edutech` and opens `https://botbruzedutech.com/` safely in a new tab.
- RoboArena Experience Format cards 2 and 4 use the exact uploaded images.
- The old public `Event Formats / Where you'll find Botbruz` section and component are removed. Its four mall activations are seeded/migrated into `successful_events`, and the existing Successful Event Gallery is now the single completed-event horizontal slider.
- The WhatsApp Community card appears once, in the Contact page left column below the four information cards, and opens the supplied WhatsApp Community URL in a new tab.

## Existing-database note
Back up the existing database and run `database/migrate-from-previous.sql`. It adds the new name columns and inserts the four former Event Formats records with unique slugs using `INSERT IGNORE`, preventing duplicate seed records.
