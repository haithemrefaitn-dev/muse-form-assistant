# SECURITY AND PRIVACY SPECIFICATION — Muse Form Assistant (MFA-001)

---

## 1. Threat Model & Trust Boundaries

| Trust Boundary | Untrusted Input | Security Control |
|---|---|---|
| **TB-1: Active Tab URL** | Arbitrary browser tab URLs | `originGuard.ts` allows ONLY exact `https://muse.ai` origin (`url.protocol === 'https:' && url.hostname === 'muse.ai'`). Non-matching tabs cannot be injected or scanned. |
| **TB-2: Target Webpage DOM** | Mutating or spoofed DOM elements on page | `domScanner.ts` only inspects visible, enabled controls; `domFiller.ts` rejects protected controls (password/OTP/consent/submit), ignores hidden inputs, checks DOM fingerprint before filling, and uses safe DOM `.value` property assignment (zero `innerHTML`, zero `eval`). |
| **TB-3: Popup <-> Content Messaging** | Malformed or unexpected runtime messages | Strict discriminated-union validator in `content/index.ts` and `popup/chromeBridge.ts` verifying sender and payload schema. |
| **TB-4: Extension Pages CSP** | Inline scripts or remote resources | MV3 CSP `"extension_pages": "script-src 'self'; object-src 'self'"` — all JS/CSS/icons bundled locally. |

---

## 2. Manifest V3 Least-Privilege Permissions

```json
{
  "manifest_version": 3,
  "permissions": ["activeTab", "scripting"],
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'"
  }
}
```

**Explicitly Omitted Permissions:** `host_permissions`, `<all_urls>`, `storage`, `unlimitedStorage`, `cookies`, `tabs` (not needed beyond `activeTab` active-tab metadata), `webRequest`, `history`, `downloads`, `proxy`, `debugger`, `sidePanel`.

---

## 3. Data Lifecycle & Zero-Persistence Guarantees

1. **Collection:** User enters non-secret profile fields (`firstName`, `lastName`, `fullName`, `email`, `username`, `organization`) into React component memory (`useReducer`).
2. **Prohibited Collection:** No password field, no OTP field, no referral code field, no legal consent toggle exists in extension state.
3. **Storage:** Zero writes to `localStorage`, `sessionStorage`, `IndexedDB`, `chrome.storage`, `document.cookie`, or filesystem.
4. **Logging:** Zero `console.log` / `console.warn` / `console.error` calls containing form values, emails, or DOM input values.
5. **Network:** Zero `fetch`, `XMLHttpRequest`, `WebSocket`, `navigator.sendBeacon`, or external asset links.
6. **Reset & Destruction:**
   - Clicking `Clear Session` or `Reset` replaces all string fields with empty strings `""` and clears scanned field lists.
   - Closing the Popup immediately destroys the popup JS execution context and garbage-collects all transient data.
7. **Honest Disclosure (`REQ-P-009`):** Both the UI and `PRIVACY.md` clearly state that clearing extension memory does **not** erase values already typed into the Muse webpage DOM, browser autofill history, or data the user manually submits to Muse/Meta.

---

## 4. Known Security & Compatibility Limitations

1. **Live Muse DOM Availability:** Because `https://muse.ai/` registration pages may be gated, region-restricted, or updated by Meta without notice, field detection relies on standard HTML/ARIA semantics and stops safely if fields do not match confidently.
2. **Browser Autofill / Page Scripts:** Once values are placed into the webpage DOM at the user's request, the webpage itself can read its own inputs; the user must verify the official `https://muse.ai` URL before clicking `Fill Form`.
