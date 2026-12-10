# SECURITY AND PRIVACY SPECIFICATION — MFA-001

**Status:** Corrected blueprint baseline; implementation and runtime verification remain pending.

## 1. Trust boundaries

| Boundary | Threat | Required control |
|---|---|---|
| Active tab | Lookalike domains, alternate ports, insecure transport | Parse URL and require `url.origin === "https://muse.ai"`. Do not accept subdomains, alternate ports, HTTP, lookalikes, or opaque URLs. |
| Page DOM | Mutable or deceptive controls | Inspect visible, enabled controls only; classify protected controls before matching; require explicit user review; stop on ambiguity or DOM drift. |
| Popup/content messaging | Forged or malformed messages | Validate message discriminant, sender tab/frame, origin, payload shape, lengths, and allowed field names at both ends. |
| Extension runtime | Remote code or unintended network access | MV3 self-only CSP; bundle all runtime assets locally; no remote scripts, dynamic code, or outbound requests. |

The exact permitted origin is **only** `https://muse.ai`. A URL with a non-default port has a different origin and must be rejected. Subdomains are not implicitly trusted. Any future origin addition requires evidence of official ownership, a documented decision, and new tests.

## 2. Least-privilege permissions

The planned manifest uses only:
- `activeTab`: temporary access to the user-invoked active tab.
- `scripting`: inject the local content script after the user invokes the extension.

Do not add `host_permissions`, `<all_urls>`, `tabs`, `storage`, `cookies`, `webRequest`, `history`, `downloads`, `proxy`, or `debugger` without a separately reviewed requirement. Verify actual browser API behavior and permission prompts in Chrome and Edge before release.

## 3. Data lifecycle — precise guarantees

1. The user manually enters non-secret profile values into the popup. They exist in the popup's JavaScript memory while it is open.
2. Only explicitly allowlisted non-secret fields may be sent to the content script for the single user-requested fill operation.
3. Passwords, OTPs, CAPTCHA responses, consent controls, referral/invitation codes, cookies, tokens, and session data are never collected, transmitted, or filled.
4. No persistent browser storage, filesystem writes, logs containing user values, telemetry, analytics, or network requests are permitted.
5. Closing the popup ends its execution context and makes its UI state unavailable. This is **not** a promise of physical memory zeroization or immediate garbage collection.
6. Values already placed in the Muse page remain in that page's DOM until the page or user changes them. Clearing popup state does not clear page inputs, browser autofill, browser history, screenshots, clipboard contents, or data already submitted to Muse.
7. The content script must not retain profile values after the immediate fill operation; avoid module-level caches, timers, observers, and persistent references to payloads.
8. A clear/reset action clears extension-owned in-memory state and temporary highlights only. It must not claim to erase data outside the extension's control.

## 4. Human control and protected fields

The user alone enters passwords and OTPs, solves CAPTCHA, reviews legal terms, checks consent, and activates the final submit control. The extension must never click submit, invoke form submission, call hidden APIs, or automate verification. If a protected or ambiguous field is present, stop and explain that manual action is required.

## 5. Message and DOM safety

- Use a closed discriminated-union message schema with strict runtime validation.
- Accept messages only from the expected extension context and the same active tab/frame that initiated the operation.
- Allowlist field identifiers and enforce bounded string lengths.
- Never use `eval`, `new Function`, `innerHTML`, or remote executable content.
- Re-check the exact tab origin immediately before injection and before filling.
- Re-scan and compare a structural fingerprint immediately before filling; stop on mismatch.
- Use native value setters and dispatch only the input/change events required for normal form behavior; do not synthesize clicks or submit events.

## 6. Known limitations and disclosures

Muse may change its registration UI or restrict access. The extension must fail closed when the expected form is unavailable or ambiguous. It cannot guarantee compatibility with every live Muse page, erase data already placed in the page, or guarantee physical memory wiping. Live account creation is not an automated test target.
