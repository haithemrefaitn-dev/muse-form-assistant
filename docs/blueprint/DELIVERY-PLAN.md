# DELIVERY PLAN — MFA-001

## Phase C — Implementation

1. Replace AI Studio starter configuration with a minimal local extension build.
2. Remove unused AI, server, environment, and animation dependencies; retain only packages required by the extension and tests.
3. Add the MV3 manifest, popup, exact-origin guard, typed message contract, safe DOM scanner/filler, transient state reducer, and EN/AR UI.
4. Keep the user in control of password, OTP, CAPTCHA, consent, and final submission.
5. Build local assets only; no runtime network access, backend, telemetry, or persistent user-data storage.

## Phase D — Verification

Run strict typecheck, unit tests, static privacy/security scan, synthetic Playwright tests, manifest validation, network inspection, and package integrity checks. Test Chrome and Edge manually. Live account creation is excluded. Publish reports with commit SHA and evidence; all unexecuted checks remain NOT RUN.

## Phase E — Delivery

Deliver source, installable unpacked extension folder, ZIP, bilingual README, no-code Chrome/Edge installation and removal guide, privacy disclosure, changelog, license decision, and a quality-gate report. Do not label the product release-ready until QG-01 through QG-10 have actual evidence.

## Release blockers

- Exact-origin guard and negative tests.
- Confirmed least-privilege manifest.
- No unwanted AI Studio/server dependencies or secrets.
- Accurate data-lifecycle disclosure.
- Human-only verification and submission.
- Reproducible build and synthetic tests.
- Verified Chrome/Edge installation and removal instructions.
