# Deployment fix – 10 December 2026

## What changed

- Restored all 32 department choices as real HTML options in the student/faculty registration form, so the list is present even before JavaScript finishes loading.
- Kept the JavaScript department-population fallback, but made it add options only when the HTML select is empty (prevents duplicate choices).
- Kept the email field and email OTP registration flow in Create account mode.
- Changed the frontend asset version in `public/index.html` so browsers request the updated CSS and JavaScript after deployment.
- Corrected the Express static-file cache rule for `.js` and `.css` assets and disabled caching for frontend assets and HTML documents. This prevents an older cached `app.js` from hiding current registration fields/options.

## Render deployment checklist

1. Extract this ZIP and make sure the folder containing `package.json` is the Render service's repository root.
2. Commit and push the contents to the exact Git branch configured in the Render service.
3. In Render, confirm the latest deploy uses that commit; use **Clear build cache & deploy** if the service continues serving an older build.
4. Build command: `npm ci`
5. Start command: `npm start`
6. Keep the existing Render environment variables configured, including the TiDB connection, `JWT_SECRET`, and Gmail API `EMAIL_USER`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REFRESH_TOKEN`. Do not put secrets in this ZIP or commit a `.env` file.
7. After deployment, open the site in a private/incognito window and choose **Create account**. Student should show the email, department and roll-number fields; department should list all 32 options. Faculty should show email and department. Guest should show email but no department/roll number.

The local `npm test` and syntax checks pass. This archive has not been deployed to your Render service and has not been tested against your live TiDB or Gmail credentials.
