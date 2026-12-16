# Project architecture
- Programme promotion pop-ups were removed on user request (2026-11-23); do not re-add promotional overlays unless asked.
- All outbound targets (booking, WhatsApp, lead-magnet signup, company site, e-mail) live in `src/lib/links.ts`; pages never hard-code them, so pending links can be swapped in one place.
- Marketing pages are composed from the shared building blocks in `src/components/site.tsx` (Page, Band, Btn, FaqList, recurring sections) to keep colours and spacing consistent.
- Contact form rules live in `src/lib/contactForm.ts` and are mirrored in the `send-contact-email` function; change both together.
- Retired URLs are redirected with `<Navigate>` routes in `src/App.tsx` instead of being deleted, because they are indexed by Google.
