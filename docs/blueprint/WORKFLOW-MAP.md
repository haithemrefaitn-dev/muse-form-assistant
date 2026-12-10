# WORKFLOW MAP — MFA-001

1. User navigates to Muse manually and opens the extension.
2. Popup checks the active tab. Only `new URL(tab.url).origin === 'https://muse.ai'` is accepted.
3. User enters non-secret profile values in popup memory.
4. User explicitly requests field detection. The extension injects its local content script after the user gesture.
5. The content script returns descriptors only; it does not return current input values. Protected, hidden, unknown, and ambiguous controls are not fillable.
6. User reviews the mapping and selects eligible fields.
7. User explicitly requests fill. The extension rechecks the origin and field semantics before assigning values.
8. The extension reports local fill success/failure. It never indicates that account registration is complete.
9. User manually enters password/OTP, completes CAPTCHA, reviews consent, and submits on the website.
10. Clear/Reset clears extension-owned popup state and returns to READY. Values already placed in the webpage remain until the user or page changes them.

## State model
`READY → DETECTING → REVIEW_REQUIRED → FILLING → FILLED` with safe exits to `NEEDS_USER_ACTION` or `ERROR`. `CLEAR_SESSION` and `RESET` always return to `READY`. There is no registration-complete state.
