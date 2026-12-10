# PROJECT CHARTER — Muse Form Assistant (MFA-001)

**Version:** 1.1 — Corrected baseline  
**Date:** 2026-12-10  
**Status:** Blueprint corrected; implementation and verification pending.

## 1. Mission

Muse Form Assistant is a privacy-first local Chrome / Microsoft Edge Manifest V3 extension that assists one user with one supported form on the exact official origin `https://muse.ai` in a manually initiated session. It fills only user-confirmed, non-secret profile fields. The user handles verification, legal consent, and final submission.

## 2. Immutable constraints

| Area | Requirement |
|---|---|
| Browsers | Chrome and Edge (Chromium), Manifest V3 |
| Stack | TypeScript, React, Vite |
| Backend/database/cloud | None |
| Persistent registration data | None |
| Operation | One form, one user-directed session |
| Permissions | Planned minimum: `activeTab`, `scripting` |
| Network/telemetry | No extension-originated external calls or telemetry |
| Human control | Password, OTP, CAPTCHA, consent, and final submit remain manual |

## 3. Prohibited scope

No bulk registration, account farming, OTP email polling/interception, CAPTCHA or 2FA bypass, referral automation, proxy/geo bypass, fingerprint spoofing, cookie/session extraction or reuse, hidden API calls, automated submission, or reuse of code with unclear licensing from external account-management projects.

## 4. Data handling

Only explicitly allowlisted non-secret fields may be held transiently and sent for the requested fill operation. Popup closure clears the popup execution context but does not promise physical memory zeroization and does not erase values already placed in the Muse page DOM or data submitted to Muse.

## 5. Governance

The project owner authorized the repair operation on 2026-12-10. Changes are isolated on a feature branch; `main` is not modified directly. This authorization permits corrective implementation within the constraints above, but does not permit weakening the constraints or claiming tests passed without execution.
