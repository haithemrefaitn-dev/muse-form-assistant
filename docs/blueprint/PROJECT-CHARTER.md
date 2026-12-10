# PROJECT CHARTER (Blueprint Copy) — Muse Form Assistant (MFA-001)

*Canonical root charter: `/PROJECT-CHARTER.md`. Both documents are kept strictly synchronized.*

## 1. Purpose & Boundaries
- **Project ID:** MFA-001
- **Product:** Muse Form Assistant (Chrome / Microsoft Edge Manifest V3 extension)
- **Single Approved Operation:** Assist one user in populating one supported registration form on `https://muse.ai/` during one manually initiated browser session.
- **Hard Boundaries:**
  - Zero backend, zero database, zero cloud services, zero telemetry, zero AI APIs.
  - Zero persistent storage (`localStorage`, `chrome.storage`, IndexedDB, cookies prohibited for form data).
  - Zero automatic submission, zero password/OTP/CAPTCHA handling, zero legal consent auto-checking.
  - Zero bulk/batch/referral/proxy/cookie-export features.

## 2. Success Definition
Success is achieved when all Quality Gates (`QG-01` through `QG-10`) are verified with actual execution evidence, the extension builds reproducibly into `extension/`, loads cleanly via Chrome/Edge `Load Unpacked`, passes all Playwright local synthetic-form tests, and includes complete bilingual documentation and a distributable `.zip` package.
