# ARCHITECTURE DECISIONS SUMMARY — Muse Form Assistant (MFA-001)

This index consolidates the architectural decisions detailed in `docs/blueprint/ARCHITECTURE.md` and `docs/blueprint/ADR-001-TECHNOLOGY-SELECTION.md`.

## Core Architectural Decisions

1. **Extension Surface (`action.default_popup`):**
   - Uses a clean Manifest V3 toolbar popup (`popup.html`, 400px–440px responsive width) rather than a persistent Side Panel.
   - Rationale: Requires zero `sidePanel` permission, avoids persistent background state, and naturally clears transient memory if the user closes the popup.

2. **Permission Model (`activeTab` + `scripting` only):**
   - `manifest.json` requests `["activeTab", "scripting"]` with **no** `host_permissions`, **no** `content_scripts` global injection, **no** `storage`, and **no** `cookies`.
   - When the user clicks the extension icon and triggers `Start` / `Detect Fields`, the popup verifies the active tab URL origin is strictly `https://muse.ai` (rejecting all other domains, subdomains not explicitly allowlisted, or non-HTTPS protocols).
   - Upon origin verification, the popup programmatically injects the compiled self-contained `content.js` script via `chrome.scripting.executeScript` and exchanges schema-validated messages via `chrome.tabs.sendMessage`.

3. **Zero Background Service Worker (`background: NONE`):**
   - All orchestration happens directly between `popup.js` and the on-demand `content.js` during the active user gesture. No background service worker is registered, reducing attack surface and memory footprint to zero when idle.

4. **Strict Separation of Pure Logic & DOM Execution:**
   - `src/shared/`: Pure, DOM-free TypeScript modules (`types.ts`, `originGuard.ts`, `validator.ts`, `fieldMatcher.ts`, `sessionReducer.ts`, `i18n.ts`). Fully unit-tested with `node:test`.
   - `src/content/`: Minimal DOM adapter (`domScanner.ts`, `domFiller.ts`, `verificationDetector.ts`, `index.ts`) bundled as a single IIFE (`extension/content.js`) with zero external imports.
   - `src/popup/`: Lightweight bilingual React UI (`App.tsx`, components) reading/writing transient React state only.

5. **Human-Control & Safe-Stop Boundaries:**
   - Password inputs (`type="password"`), OTP/verification code inputs, CAPTCHA/Turnstile/reCAPTCHA iframes, legal consent checkboxes (`terms`, `privacy`, `agree`), and submit buttons (`type="submit"`, `"Create Account"`, `"Sign Up"`, `"Continue"`) are explicitly classified as **Protected / Human-Only Controls** (`isProtected: true`) and can **never** be filled or clicked by the extension.
   - If the DOM changes unexpectedly between `Detect` and `Fill` (e.g., field disappears, type changes, or a verification gate appears), the filler halts immediately (`Needs User Action` or `Error`) and reports the exact reason to the user.
