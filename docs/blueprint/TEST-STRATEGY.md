# TEST STRATEGY & QUALITY GATES — MFA-001

**Execution status at this revision:** The cases below are planned. Unless accompanied by a dated execution artifact, they are **NOT RUN**. Blueprint review is not test evidence.

## 1. Quality gates

| Gate | Scope | Required evidence |
|---|---|---|
| QG-01 | TypeScript | Strict typecheck completes with exit code 0. |
| QG-02 | Static security scan | Source and built output contain no prohibited APIs or remote executable resources. |
| QG-03 | Unit tests | All pure-module tests pass, including origin, matcher, validator, reducer, and message schema. |
| QG-04 | Popup UI | Real browser test verifies validation, mapping review, RTL/LTR, reset, and error states. |
| QG-05 | Synthetic DOM | Playwright against local synthetic form only; no live registration. |
| QG-06 | Manifest | MV3 manifest parses; only approved permissions; strict self-only CSP. |
| QG-07 | Privacy | No persistent storage or sensitive-value logging; state and data-flow inspection documented. |
| QG-08 | Network | No extension-originated external requests during synthetic test run. |
| QG-09 | Failure handling | Origin mismatch, DOM drift, unknown fields, protected fields, and malformed messages fail closed. |
| QG-10 | Packaging | ZIP integrity and manual Load Unpacked smoke test in Chrome and Edge. |

## 2. Required origin tests

Allow only `https://muse.ai`. Reject:
- `http://muse.ai`
- `https://muse.ai:8443`
- `https://sub.muse.ai`
- `https://evil-muse.ai`
- `https://muse.ai.example.com`
- `https://museaicreator.xyz`
- `chrome://`, `file://`, malformed URLs, and opaque origins.

## 3. Unit test inventory

- Validator: valid/invalid email, field-specific limits, whitespace, empty optional fields.
- Matcher: label, ARIA, autocomplete, conflicting signals, low confidence, unknown fields.
- Protected classifier: password, OTP, CAPTCHA, consent, terms, referral/invite, hidden, and submit controls are never fillable.
- Origin guard: exact origin allowlist including alternate-port and subdomain rejection.
- Reducer: legal transitions; clear/reset always return to READY; no registration-complete state.
- Message validation: malformed, oversized, unknown, and disallowed payload fields rejected.
- i18n: English/Arabic key parity and directionality.

## 4. Synthetic browser tests

Use a clearly labeled local HTML fixture and Playwright. Cover discovery, labels/ARIA, placeholder matching, user-confirmed filling, no submit activation, optional fields, unknown fields, invalid input, DOM drift, dynamically revealed controls, protected controls, reset behavior, popup reopening, no external requests, and packaging. Do not use a live Muse registration flow as an automated test.

## 5. Evidence rules

Every test report must include date/time, commit SHA, environment, exact command or manual procedure, exit status, observed result, and evidence path. Mark unexecuted or unavailable checks **NOT RUN**. Do not infer test success from a successful file sync, blueprint review, or build plan. Do not claim production compatibility based only on synthetic fixtures.
