# SYSTEM ARCHITECTURE — Muse Form Assistant (MFA-001)

**Target:** Chrome / Microsoft Edge, Manifest V3  
**Runtime:** Local browser extension; no backend, database, telemetry, or external runtime calls.

## 1. Product boundary

A user-invoked assistant for one supported form on the exact origin `https://muse.ai`. The user manually reviews and submits the form. This is not an account manager, bulk registration tool, credential vault, OTP service, or automation bot.

## 2. Components

- **Popup (React + TypeScript):** collects optional, non-secret profile fields in transient component state; displays detected fields and confidence; requires the user to confirm the mapping and fill action.
- **Chrome bridge:** obtains the active tab only after a user gesture, validates its exact origin, and injects the bundled content script using `activeTab` + `scripting`.
- **Content script:** scans visible, enabled form controls; identifies protected/ambiguous fields; fills only allowlisted fields explicitly confirmed by the user; returns a minimal result without retaining values.
- **Shared pure modules:** origin validation, field classification/matching, payload validation, state transitions, and translations.
- **Tests:** unit tests plus Playwright tests against a synthetic local form only.

## 3. Exact origin rule

Use URL parsing and require `url.origin === "https://muse.ai"`. Do not rely on separate protocol/hostname checks because they do not reject a non-default port. Reject subdomains, alternate ports, HTTP, lookalike domains, browser-internal pages, and malformed URLs. No wildcard host matching.

## 4. Data contract

Only allowlisted non-secret fields may cross the popup/content boundary: `firstName`, `lastName`, `fullName`, `email`, `username`, and `organization`. Enforce a closed schema, field-specific length limits, and safe string handling. Never include passwords, OTP, CAPTCHA, consent, referral/invite values, cookies, tokens, or page input values in responses or logs.

Messages are limited to:
- `PING`: verify that the content script is active.
- `DETECT_FIELDS`: return semantic descriptors only, never current values.
- `FILL_FIELDS`: fill only user-confirmed allowlisted fields after origin and DOM-drift revalidation.
- `CLEAR_HIGHLIGHTS`: remove extension-added visual highlights.

## 5. Field matching and protected-field policy

Inspect visible, enabled input/select/textarea controls. Use labels, ARIA names, autocomplete, type, and placeholder as matching signals. Protected-field classification takes precedence over positive matches. Always block password, OTP/one-time-code, CAPTCHA, consent/terms/privacy/agree, submit controls, referral/invitation fields, hidden controls, and ambiguous or unknown fields. Require user review of proposed mappings; confidence is advisory, not permission to fill.

## 6. State model

Use explicit states such as `READY`, `DETECTING`, `REVIEW_REQUIRED`, `FILLING`, `FILLED`, `NEEDS_USER_ACTION`, and `ERROR`. Do not use a registration-complete state: the extension cannot know whether Muse accepted or completed account creation.

`CLEAR_SESSION` and `RESET` both clear extension-owned transient state and return to `READY`; neither means registration completed nor erases values already in the webpage DOM. A successful local fill may transition to `FILLED`, which means only that the requested local field-fill operation reported success.

## 7. Build layout

The implementation may organize source under `src/shared/`, `src/content/`, and `src/popup/`. The build must emit a valid MV3 package with a popup entry, a standalone content-script bundle, local assets, and a manifest. Do not copy the entire source tree into the distributable. No service worker is needed unless a reviewed browser requirement proves otherwise.

## 8. Runtime security

Use only `activeTab` and `scripting` unless a documented review approves another permission. Keep extension CSP self-only. No remote assets, network APIs, dynamic code, storage APIs, cookies, or background automation. Revalidate origin immediately before injection and filling; fail closed on any mismatch.
