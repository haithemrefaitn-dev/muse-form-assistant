# REQUIREMENTS REGISTER — Muse Form Assistant (MFA-001)

Every requirement has a unique ID linked to Screens (`SCR-*`), Actions (`ACT-*`), Test Cases (`TC-*`), and Quality Gates (`QG-*`).

---

## 1. Functional Requirements (`REQ-F-*`)

| ID | Priority | Requirement | Screen(s) | Action(s) | Test Case(s) | Quality Gate |
|---|---|---|---|---|---|---|
| `REQ-F-001` | P1 | Bilingual local UI in Arabic (RTL) and English (LTR). | `SCR-01`..`SCR-05` | `ACT-01` | `UT-06`, `TC-04` | `QG-04` |
| `REQ-F-002` | P1 | Form for user-supplied transient data (no passwords/OTP). | `SCR-02` | `ACT-03` | `TC-04`, `TC-05`, `TC-06` | `QG-04` |
| `REQ-F-003` | P0 | Validate user inputs (email format, length, allowed chars) before use. | `SCR-02`, `SCR-05` | `ACT-03`, `ACT-06` | `UT-01`, `TC-08` | `QG-03`, `QG-04` |
| `REQ-F-004` | P1 | Detect visible form fields using page elements and semantic properties. | `SCR-03` | `ACT-04` | `TC-01`, `TC-10` | `QG-05` |
| `REQ-F-005` | P1 | Match fields using `<label>`, accessible name, `placeholder`, `autocomplete`, and DOM context. | `SCR-03` | `ACT-04` | `UT-02`, `TC-02`, `TC-03` | `QG-03`, `QG-05` |
| `REQ-F-006` | P0 | Fill only fields identified with sufficient confidence (`high` or user-confirmed `medium`). | `SCR-03`, `SCR-04` | `ACT-05`, `ACT-06` | `UT-02`, `TC-04` | `QG-03`, `QG-05` |
| `REQ-F-007` | P0 | Display unrecognized/unsupported fields explicitly instead of guessing. | `SCR-03` | `ACT-04` | `TC-07` | `QG-05`, `QG-09` |
| `REQ-F-008` | P1 | Display a clear summary of filled, skipped, and manual-required fields. | `SCR-04` | `ACT-06` | `TC-04`, `TC-06` | `QG-04`, `QG-05` |
| `REQ-F-009` | P0 | Allow user review/adjustment of every mapped field before filling. | `SCR-03` | `ACT-05` | `TC-04`, `TC-05` | `QG-04` |
| `REQ-F-010` | P0 | Hand control to user on verification, consent checkbox, CAPTCHA, or OTP step. | `SCR-04` | `ACT-06` | `UT-05`, `TC-11` | `QG-05`, `QG-09` |
| `REQ-F-011` | P0 | Never automatically submit forms or create accounts; user performs final submit. | `SCR-04` | `ACT-06` | `TC-04`, `TC-11` | `QG-05`, `QG-09` |
| `REQ-F-012` | P0 | Provide `Clear Session` button to wipe transient session data. | `SCR-01`, `SCR-04` | `ACT-07` | `UT-04`, `TC-12`, `TC-13` | `QG-04`, `QG-07` |
| `REQ-F-013` | P1 | Provide `Reset` button to restore initial `Ready` state. | `SCR-01`, `SCR-04` | `ACT-08` | `UT-04`, `TC-12` | `QG-04` |
| `REQ-F-014` | P1 | Show explicit status: `Ready`, `Detecting`, `Filled`, `Needs User Action`, `Completed`, `Error`. | `SCR-01`..`SCR-05` | `ACT-02`..`ACT-08` | `UT-04`, `TC-04`, `TC-11` | `QG-04` |
| `REQ-F-015` | P0 | Stop safely if unexpected DOM structure changes occur between detect and fill. | `SCR-05` | `ACT-06` | `TC-09` | `QG-09` |
| `REQ-F-016` | P0 | Block filling any unknown, hidden, or protected field. | `SCR-03`, `SCR-05` | `ACT-06` | `UT-02`, `TC-07`, `TC-11` | `QG-03`, `QG-09` |

---

## 2. Privacy Requirements (`REQ-P-*`)

| ID | Priority | Requirement | Verification | Quality Gate |
|---|---|---|---|---|
| `REQ-P-001` | P0 | Zero `localStorage` usage for registration data. | Static scan + `TC-13` | `QG-07` |
| `REQ-P-002` | P0 | Zero `IndexedDB` usage. | Static scan + `TC-13` | `QG-07` |
| `REQ-P-003` | P0 | Zero `chrome.storage` usage for registration data. | Static scan + `TC-13` | `QG-07` |
| `REQ-P-004` | P0 | Zero cookie creation, reading, or export. | Manifest + static scan + `TC-13` | `QG-06`, `QG-07` |
| `REQ-P-005` | P0 | Never collect, generate, store, or log passwords or OTPs. | UI audit + `UT-02` + `TC-11` | `QG-07`, `QG-09` |
| `REQ-P-006` | P0 | Never log PII or form values to `console.*`. | Static scan + browser console check | `QG-07` |
| `REQ-P-007` | P0 | No account history, database, vault, or disk exports. | Code audit + `QG-07` | `QG-07` |
| `REQ-P-008` | P0 | Clear in-memory state on `Clear Session`, `Reset`, or popup close. | `UT-04`, `TC-12`, `TC-13` | `QG-07` |
| `REQ-P-009` | P1 | Disclose clearly that clearing extension memory does not erase data already sent to Muse or cached by the browser. | UI notice + `PRIVACY.md` | `QG-07` |
| `REQ-P-010` | P0 | Zero external network requests, telemetry, or analytics. | Network interception `TC-14` | `QG-08` |

---

## 3. Security Requirements (`REQ-S-*`)

| ID | Priority | Requirement | Verification | Quality Gate |
|---|---|---|---|---|
| `REQ-S-001` | P0 | Minimal MV3 permissions (`activeTab`, `scripting` only; no `host_permissions`, no `cookies`, no `all_urls`). | Manifest check | `QG-06` |
| `REQ-S-002` | P0 | Strict origin allowlist (`https://muse.ai` only in production). | `UT-03` | `QG-03`, `QG-06` |
| `REQ-S-003` | P0 | Runtime schema validation of all `chrome.tabs.sendMessage` / `onMessage` payloads. | `UT-05` + code audit | `QG-03` |
| `REQ-S-004` | P0 | Strict MV3 CSP (`script-src 'self'; object-src 'self'`), no `eval`, no `innerHTML` injection. | Manifest + static scan | `QG-02`, `QG-06` |
| `REQ-S-005` | P0 | Safe error messages with zero PII/value leakage. | Code audit + `TC-08` | `QG-07`, `QG-09` |

---

## 4. UI / Accessibility Requirements (`REQ-U-*`)

| ID | Priority | Requirement | Verification | Quality Gate |
|---|---|---|---|---|
| `REQ-U-001` | P1 | Responsive popup layout (400–440px) supporting RTL (Arabic) and LTR (English). | `TC-04` + visual inspection | `QG-04` |
| `REQ-U-002` | P1 | Full keyboard navigation (`Tab`, `Enter`, `Space`, visible focus rings) and WCAG AA contrast. | Playwright accessibility snapshot | `QG-04` |
| `REQ-U-003` | P1 | Explicit Loading, Empty, Success, Needs User Action, and Error states. | `TC-04`, `TC-07`, `TC-08`, `TC-11` | `QG-04` |
| `REQ-U-004` | P0 | Zero unconnected/dead buttons, zero admin dashboards or sidebars. | Code & UI audit | `QG-04` |
