## 2026-12-12 – Date-of-birth account recovery and IKS navigation

- Removed email/SMS OTP registration and password-reset flows.
- Registration now stores date of birth for Student, Faculty and Guest accounts.
- Password recovery verifies phone and date of birth, with department required for Faculty/Student and roll number additionally required for Students.
- Normalized Indian mobile numbers so `+91`-prefixed and 10-digit formats match.
- Removed HOD from the sign-in role choices.
- Replaced the AI shortcut in the IKS side menu with Notices.
- Added the `users.date_of_birth` schema field and startup migration.

# Changelog

## Consolidated engineering pass

- Retained the existing RUIKS product structure, pages, assets, database schema and API surface.
- Prevented public self-registration for faculty, HOD and administrator roles; student and guest self-registration remain available.
- Added dedicated sign-in and registration rate limits.
- Replaced permissive cross-origin access with an explicit allowlist.
- Added trusted-proxy configuration for deployments behind a reverse proxy.
- Restricted upload MIME types and bounded multipart fields/parts.
- Returned a conflict response for duplicate phone/roll-number constraints.
- Added cache policies for static assets while keeping the HTML entry point non-cacheable.
- Added accessibility support for keyboard focus, skip navigation and reduced motion.
- Added local structural/syntax checks and refreshed setup, security and deployment documentation.
- Removed the supplied `.env` file from the distributable and added a credential-rotation notice.

## Verification boundary

Local project checks pass. Live database, Cloudinary, hosting, SMS/OTP, load and external dependency-audit checks were not possible without the relevant service access/network. See `README.md` and `SECURITY-ROTATION-REQUIRED.md`.

## 2026-12-12 – IKS feed, video player, notices and exam timezone
- Excluded notice posts from the Home feed; notices remain accessible from the Notices menu.
- Video cards now open a dedicated watch page with an autoplaying HTML5 player, title and description.
- Notice image uploads are rendered as notice photographs in the Notices feed instead of generic attachment links.
- Exam start/end values selected in the browser's local timezone are converted to UTC ISO timestamps before submission, preventing the Render UTC / India IST 5-hour-30-minute offset.

## Notice, messaging and unread UI update
- Added a dedicated full-page notice reader; selecting a notice opens its complete content and previews attached images or PDFs in-page.
- Kept notices out of Home and made notice feed cards open the dedicated reader.
- Restyled the direct-message contact header with a compact WhatsApp-inspired green identity bar; removed the secondary blue community label and reduced the contact name size.
- Added a draggable floating Previous conversations panel on the Direct messages page.
- Added small red unread-count badges over sender profile pictures in unread and conversation-history lists.


## PDF URL source fix (2026-12-12)
- Removed the invalid Cloudinary fl_inline transformation from PDF delivery.
- Normalized legacy saved Cloudinary URLs in posts API responses and newly uploaded files.
- Added cache-busting for the updated frontend script.
