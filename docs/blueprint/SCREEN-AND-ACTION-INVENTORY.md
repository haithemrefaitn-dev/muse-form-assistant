# SCREEN AND ACTION INVENTORY — Muse Form Assistant (MFA-001)

---

## 1. Screen & State Inventory (`SCR-*`)

| ID | Screen / View | Purpose | Linked Requirements |
|---|---|---|---|
| `SCR-01` | **Popup Header & Status Shell** | Text logo `Muse Form Assistant`, `AR / EN` toggle, active tab origin badge, 6-state status pill (`Ready`, `Detecting`, `Filled`, `Needs User Action`, `Completed`, `Error`), global `Clear Session` & `Reset` controls. | `REQ-F-001`, `REQ-F-012`, `REQ-F-013`, `REQ-F-014`, `REQ-U-001` |
| `SCR-02` | **Start & User Data Entry Panel** | `Start` connection check button, transient form inputs (`firstName`, `lastName`, `fullName`, `email`, `username`, `organization`), inline validation errors, explicit notice that passwords/OTPs are never entered here. | `REQ-F-002`, `REQ-F-003`, `REQ-P-005`, `REQ-U-003` |
| `SCR-03` | **Field Detection & Mapping Review Panel** | `Detect Fields` trigger, list of matched visible fields with confidence & DOM cue + include/exclude checkbox, list of unrecognized fields (`REQ-F-007`), list of detected human-only gates (Password/CAPTCHA/Consent/Submit), `Fill Form` CTA. | `REQ-F-004`..`REQ-F-009`, `REQ-F-016` |
| `SCR-04` | **Fill Summary & Human Handoff Panel** | Summary of filled fields + verified values count, list of manual items awaiting user (`Password`, `Terms`, `Verification/CAPTCHA`, `Final Submit`), `Mark Session Completed` / `Clear Session` / `Reset`, privacy wipe disclaimer (`REQ-P-009`). | `REQ-F-008`, `REQ-F-010`, `REQ-F-011`, `REQ-P-008`, `REQ-P-009` |
| `SCR-05` | **Safe Stop / Error State Panel** | Clear bilingual message when active tab is not `https://muse.ai/`, no visible form exists, DOM structure drifted, or an unexpected verification wall blocks progress. | `REQ-F-015`, `REQ-S-002`, `REQ-S-005`, `REQ-U-003` |
| `SCR-06` | **Local Synthetic Test Form (`test-form.html`)** | Local-only HTML form simulating standard registration inputs, optional fields, unknown field, dynamic DOM toggle, CAPTCHA/OTP simulation, and manual submit button for Playwright testing. Not part of production Muse execution. | `QG-05`, `QG-09` |

---

## 2. Action Inventory (`ACT-*`)

| ID | Control Label (EN / AR) | Screen | Trigger & Handler Behavior | Guardrails |
|---|---|---|---|---|
| `ACT-01` | `العربية` / `English` | `SCR-01` | Toggles UI locale (`en` / `ar`) and document `dir` (`ltr` / `rtl`) in memory only. | Does not persist to `localStorage`. |
| `ACT-02` | `Start` / `بدء الجلسة` | `SCR-02` | Queries active tab URL via `chrome.tabs.query`, checks `originGuard`, enables form & detection controls if valid `https://muse.ai`. | Fails safely on any non-Muse origin. |
| `ACT-03` | Input Fields (`onChange`) | `SCR-02` | Updates React transient state and runs pure `validator.ts` checks. | Never accepts password/OTP; never logs values. |
| `ACT-04` | `Detect Fields` / `اكتشاف الحقول` | `SCR-03` | Injects `content.js` via `chrome.scripting.executeScript`, sends `DETECT_FIELDS` message, updates `Detecting` -> `Ready to Fill` or `Needs User Action` / `Error`. | Skips hidden inputs (`display:none`, `visibility:hidden`, `type="hidden"`). |
| `ACT-05` | Mapping Checkboxes | `SCR-03` | Lets user toggle which matched fields will be populated. | Unrecognized & protected fields cannot be toggled ON. |
| `ACT-06` | `Fill Form` / `تعبئة النموذج` | `SCR-03` | Validates user inputs (`ACT-03`), sends `FILL_FIELDS` with confirmed `(fieldId, canonicalKey, value)` list, verifies DOM `.value` after fill, transitions to `Filled` or `Needs User Action` or `Error` on DOM drift. | Never clicks submit, never checks consent, never fills password/OTP. |
| `ACT-07` | `Clear Session` / `مسح الجلسة` | `SCR-01`, `SCR-04` | Wipes all in-memory user values, clears detected field snapshots, tells content script to clear transient highlights, sets status `Completed` (or `Ready` if pre-fill). | Zeroes state variables immediately. |
| `ACT-08` | `Reset` / `إعادة تعيين` | `SCR-01`, `SCR-04` | Executes `Clear Session` + resets form validation errors, scan results, and state back to initial `Ready`. | Restores clean initial UI. |
