'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
for (const relative of [
    'src/server.js', 'public/index.html', 'public/app.js', 'public/styles.css',
    'database/schema.sql', 'database/habitup.sql', '.env.example'
]) {
    assert.ok(fs.existsSync(path.join(root, relative)), `Missing required project file: ${relative}`);
}
assert.ok(!fs.existsSync(path.join(root, '.env')), 'A live .env file must never be included in a distributable archive.');

for (const file of ['src/server.js', 'public/app.js']) {
    const result = spawnSync(process.execPath, ['--check', path.join(root, file)], { encoding: 'utf8' });
    assert.equal(result.status, 0, `${file} has a syntax error:\n${result.stderr}`);
}

const server = fs.readFileSync(path.join(root, 'src/server.js'), 'utf8');
const frontend = fs.readFileSync(path.join(root, 'public/app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'public/index.html'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'public/styles.css'), 'utf8');

assert.match(server, /registrationLimiter/);
assert.match(server, /CREATE TABLE IF NOT EXISTS post_views/);
assert.match(server, /\/api\/posts\/:id\/view/);
assert.match(server, /COUNT\(\*\) FROM post_views/);
assert.match(frontend, /observePostViews\(content\)/);
assert.match(frontend, /data-post-view-id/);
assert.match(server, /loginLimiter/);
assert.ok(server.includes('/api/auth/register'));
assert.ok(server.includes('/api/auth/recovery/check'));
assert.ok(server.includes('/api/auth/recovery/verify-dob'));
assert.ok(server.includes('/api/auth/recovery/add-dob'));
assert.ok(server.includes('/api/auth/recovery/reset'));
assert.match(server, /normalizeIndianPhone/);
assert.match(server, /date_of_birth/);
assert.match(server, /acceptedUploadTypes/);
assert.doesNotMatch(server, /request-otp|verify-otp|otp_hash|sendEmailOtp/i);

assert.match(frontend, /forgotPasswordLink/);
assert.match(frontend, /dateOfBirth/);
assert.match(frontend, /recovery\/check/);
assert.match(frontend, /recovery\/verify-dob/);
assert.match(frontend, /recovery\/add-dob/);
assert.match(frontend, /recovery\/reset/);
assert.match(frontend, /Notices/);
assert.ok(!frontend.includes("['Gemini AI'"));
assert.doesNotMatch(frontend, /registrationOtp|resetOtp|request-otp|verify-otp/i);
assert.match(frontend, /Cannot connect to the portal server/);

assert.match(html, /<form id="authForm" novalidate>/);
assert.match(html, /name="dateOfBirth"/);
assert.doesNotMatch(html, /value="hod"/);
assert.match(html, /recoveryRole/);
assert.match(styles, /prefers-reduced-motion/);
assert.match(styles, /:focus-visible/);

console.log('RUIKS project checks passed.');
console.log('Note: these are local structural and syntax checks, not a live database, Cloudinary or deployment integration test.');
