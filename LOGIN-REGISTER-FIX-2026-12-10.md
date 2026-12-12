# Login and account creation fix — 10 December 2026

## Changes
- Removed the HTML `minlength=10` constraint from the shared password field. It was applied to login as well as registration, so existing accounts with passwords shorter than 10 characters could be blocked by the browser before the Continue submit handler ran.
- Kept the 10-character minimum enforced in the registration flow and by the server.
- Added explicit 10-digit mobile and non-empty password validation messages for login and registration.
- Added a clear message when the browser cannot reach the backend API.
- Added `novalidate` to the authentication form so the app can display its own validation feedback rather than silently stopping on hidden/dynamic fields.
- Updated the frontend asset version so browsers request the corrected JavaScript.

## Verification
- `node --check public/app.js` — passed.
- `node --check src/server.js` — passed.
- `npm test` — passed.
- Live TiDB, SMTP/OTP and production login tests still require the deployment environment and valid `.env` settings.

## Multer audit warning
The uploaded lockfile resolves `multer@1.4.5-lts.2`, which is deprecated and flagged by npm. I attempted to retrieve Multer 2.x, but package registry access timed out in this environment, so I did not edit the lockfile to an unverified/inconsistent dependency. After network access is available, run `npm install multer@^2` and then `npm audit`; review the results before considering any `--force` upgrade.
