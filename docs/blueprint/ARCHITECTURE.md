# SYSTEM ARCHITECTURE — Muse Form Assistant (MFA-001)

**Standard:** Chrome / Edge Manifest V3  
**Runtime:** 100% Local Browser (Zero Backend, Zero Database, Zero External Calls)

---

## 1. Component Architecture

```text
+-------------------------------------------------------------------+
| Chrome / Microsoft Edge Browser                                   |
|                                                                   |
|  +-----------------------------+      chrome.tabs / scripting     |
|  | Extension Popup (popup.html)| <----------------------------+   |
|  | - React 19 + Tailwind CSS   |                              |   |
|  | - In-Memory State Only      |   1. Verify activeTab origin |   |
|  | - Pure Logic (src/shared/*) |   2. Inject content.js       |   |
|  +--------------+--------------+   3. Send DETECT / FILL msg  |   |
|                 |                                             |   |
|                 v (Validated Message Contract)                v   |
|  +------------------------------------------------------------+   |
|  | Active Tab: https://muse.ai/* ONLY                         |   |
|  |  +------------------------------------------------------+  |   |
|  |  | Injected Content Script (content.js - IIFE bundle)   |  |   |
|  |  | - domScanner: inspects visible controls & labels     |  |   |
|  |  | - verificationDetector: flags CAPTCHA/OTP/Consent    |  |   |
|  |  | - domFiller: fills confirmed inputs + verifies value |  |   |
|  |  | - Never clicks Submit / Never reads passwords/cookies|  |   |
|  |  +------------------------------------------------------+  |   |
|  +------------------------------------------------------------+   |
+-------------------------------------------------------------------+
```

---

## 2. Planned Directory Structure (Post-Approval)

```text
/
├── docs/blueprint/            # Blueprint OS specifications
├── extension/                 # Built unpackable MV3 output (ready for Load Unpacked)
│   ├── manifest.json          # MV3 manifest (activeTab + scripting only)
│   ├── popup.html             # Popup entry HTML
│   ├── content.js             # Standalone IIFE content script
│   ├── assets/                # Local bundled popup JS/CSS
│   └── icons/                 # Local PNG extension icons (16, 48, 128)
├── src/
│   ├── shared/                # Pure TypeScript logic (DOM-free, unit-tested)
│   │   ├── types.ts           # Strict interfaces & message union schemas
│   │   ├── originGuard.ts     # Exact https://muse.ai origin validation
│   │   ├── validator.ts       # Input validation (email, name, username)
│   │   ├── fieldMatcher.ts    # Semantic scoring (label, aria, placeholder, autocomplete)
│   │   ├── sessionReducer.ts  # 6-state machine & zero-wipe reset reducer
│   │   └── i18n.ts            # EN/AR dictionary & direction helpers
│   ├── content/               # Content script DOM adapter
│   │   ├── domScanner.ts      # Collects visible fields + DOM fingerprint
│   │   ├── verificationDetector.ts # Detects CAPTCHA, OTP, consent, submit
│   │   ├── domFiller.ts       # Drift-checked value setter + React/DOM event dispatch
│   │   └── index.ts           # Validated chrome.runtime.onMessage listener
│   ├── popup/                 # Lightweight React Popup UI
│   │   ├── components/        # HeaderStatus, UserDataForm, FieldMappingReview, FillSummary
│   │   ├── chromeBridge.ts    # Thin wrapper over chrome.tabs & chrome.scripting
│   │   ├── App.tsx            # Root transient-state controller
│   │   └── main.tsx           # Popup mount
│   └── manifest.json          # Source MV3 manifest template
├── test/
│   ├── unit/*.test.ts         # node:test unit suites (pure logic)
│   ├── e2e/test-form.html     # Local synthetic registration form (SCR-06)
│   └── e2e/verify-extension.mjs # Automated verification script (Playwright CLI / Chromium)
├── scripts/
│   ├── build-extension.mjs    # Builds popup + IIFE content.js + copies manifest/icons -> extension/
│   └── package-zip.py         # Packages extension/ -> dist/muse-form-assistant-v1.0.0.zip
└── ...documentation files
```

---

## 3. Inter-Component Message Contract

All messages between `popup` and `content.js` use discriminated unions validated at runtime:

1. `PING`: Verifies `content.js` is active in the current tab.
2. `DETECT_FIELDS`: Scans visible inputs, computes a lightweight `domFingerprint`, detects protected/verification elements, and returns `FieldDescriptor[]` (no sensitive values read).
3. `FILL_FIELDS`: Carries `expectedFingerprint` + `FillInstruction[]` (only confirmed non-protected fields). Returns `FillResult` (`filledFieldIds`, `failedFieldIds`, `domDrifted`, `verificationDetected`).
4. `CLEAR_HIGHLIGHTS`: Removes any temporary visual focus/outline class added during detection/fill.

---

## 4. Field Detection & Matching Strategy (`REQ-F-004`..`REQ-F-007`)

Instead of brittle hardcoded CSS selectors, `domScanner.ts` extracts semantic signals for every **visible, enabled** `<input>`, `<select>`, and `<textarea>`:
- Associated `<label for="...">` or wrapping `<label>` text
- `aria-label` / `aria-labelledby` resolved text
- `autocomplete` attribute (`given-name`, `family-name`, `name`, `email`, `username`, `organization`)
- `placeholder`, `name`, `id`, `type`

`fieldMatcher.ts` scores these signals deterministically:
- **Protected Gate Check First:** If `type === 'password'`, `type === 'checkbox'` (consent/terms), `autocomplete === 'one-time-code'`, or signal matches `otp|verification|captcha|passcode|pin|password|terms|privacy|agree|referral|invite`, classify as `PROTECTED_HUMAN_ONLY` and **never** allow auto-fill.
- **High Confidence (`>= 80`):** Exact `autocomplete` or clear multi-signal match (e.g., `type="email"` + label `"Email"`).
- **Medium Confidence (`50..79`):** Single reliable cue (e.g., placeholder `"First name"`). User must confirm/keep checked.
- **Unrecognized (`< 50` or conflicting):** Marked `unrecognized` (`REQ-F-007`) and blocked from filling (`REQ-F-016`).
