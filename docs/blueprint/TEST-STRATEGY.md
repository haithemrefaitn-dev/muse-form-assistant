# TEST STRATEGY & QUALITY GATES — Muse Form Assistant (MFA-001)

---

## 1. Quality Gates (`QG-01` .. `QG-10`)

| Gate | Scope | Execution Method | Pass Criteria |
|---|---|---|---|
| `QG-01` | TypeScript | `npm run lint` (`tsc --noEmit` with `strict: true`) | Zero compiler errors across `src/` and `test/`. |
| `QG-02` | Static Analysis | CSP, permission, and prohibited-API grep audit (`eval`, `innerHTML`, `localStorage`, `chrome.storage`, `fetch`, `cookies`) | Zero prohibited APIs in `src/` and `extension/`. |
| `QG-03` | Unit Tests | `npx --yes tsx --test test/unit/*.test.ts` | All `UT-01`..`UT-06` pass deterministically. |
| `QG-04` | UI Tests | Playwright against rendered Popup UI (`popup.html` with test bridge) | Bilingual toggle, RTL/LTR, validation, review toggles, Clear Session, Reset, states pass. |
| `QG-05` | Browser Tests | Playwright against `test/e2e/test-form.html` (`SCR-06`) | All `TC-01`..`TC-15` synthetic DOM scenarios pass in real Chromium. |
| `QG-06` | Permissions | Inspect built `extension/manifest.json` | MV3 valid; only `activeTab` and `scripting`; strict CSP. |
| `QG-07` | Privacy | Storage & console inspection during E2E run | `localStorage.length === 0`, zero IndexedDB, zero PII in console logs. |
| `QG-08` | Network | Playwright request interception during Popup + Content execution | Zero external HTTP requests emitted by extension code. |
| `QG-09` | Failure Handling | DOM drift, hidden field, unknown field, CAPTCHA/OTP gate tests | Extension halts safely, never guesses, never clicks Submit. |
| `QG-10` | Packaging | `npm run build` + `python3 scripts/package-zip.py` + `unzip -t` + Chromium extension check | `extension/` builds cleanly and ZIP verifies intact. |

---

## 2. Unit Test Suites (`UT-01` .. `UT-06`)

- `UT-01`: `validator.test.ts` — valid/invalid email, length bounds, whitespace normalization, empty optional fields.
- `UT-02`: `fieldMatcher.test.ts` — label matching, placeholder matching, `autocomplete` priority, confidence thresholds, rejection of unknown fields, blocking of password/OTP/consent/submit.
- `UT-03`: `originGuard.test.ts` — allows `https://muse.ai/*`, blocks `http://muse.ai`, `https://evil-muse.ai`, `https://museaicreator.xyz`, `chrome://`, `file://`.
- `UT-04`: `sessionReducer.test.ts` — all 6 status transitions (`Ready`, `Detecting`, `Filled`, `Needs User Action`, `Completed`, `Error`) and complete state wipe on `CLEAR_SESSION` / `RESET`.
- `UT-05`: `messageValidation.test.ts` — rejects malformed message shapes and unknown actions.
- `UT-06`: `i18n.test.ts` — parity check ensuring every key exists in both `en` and `ar` dictionaries.

---

## 3. Local Synthetic Form E2E Test Cases (`TC-01` .. `TC-15`)

Executed in Chromium against `test/e2e/test-form.html` (clearly labeled synthetic form, **never** real Muse account creation):
- `TC-01`: Visible field discovery (ignores `display:none` and `type="hidden"`).
- `TC-02`: `<label for>` and `aria-label` matching.
- `TC-03`: `placeholder` matching when label is absent.
- `TC-04`: Controlled filling of confirmed fields + post-fill `.value` verification + submit button NOT clicked.
- `TC-05`: Optional fields left blank without error.
- `TC-06`: Required fields status reflected accurately in summary.
- `TC-07`: Unknown/ambiguous field (`"Favorite Color"` / custom `data-field`) flagged as unrecognized and NOT filled.
- `TC-08`: Invalid user input (malformed email) blocked by validation before filling.
- `TC-09`: DOM mutation between `Detect` and `Fill` (input removed or renamed) triggers safe stop (`Error`).
- `TC-10`: Dynamic field revealed after user toggle is detected on re-scan.
- `TC-11`: Presence of CAPTCHA container / OTP input / terms checkbox triggers `Needs User Action` and leaves them untouched.
- `TC-12`: `Clear Session` and `Reset` wipe Popup state and clear highlights.
- `TC-13`: Re-opening Popup starts completely empty (zero persistence in `localStorage` / `sessionStorage` / IndexedDB).
- `TC-14`: Zero external network requests during entire lifecycle.
- `TC-15`: Clean TypeScript + Vite build (`QG-01`, `QG-10`).

*Reporting Rule:* Any check not executed must be marked `NOT RUN`; synthetic local tests never claim live Muse production compatibility.
