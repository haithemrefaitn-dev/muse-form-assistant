# SCREEN & ACTION INVENTORY — MFA-001

| Screen | Purpose |
|---|---|
| Popup | Language toggle, origin status, non-secret profile fields, detection and fill actions. |
| Mapping review | Matched fields with confidence, unknown/protected fields disabled, explicit user selection. |
| Result/handoff | Local fill outcome and reminder that password, OTP, CAPTCHA, consent, and submit are manual. |
| Safe stop | Unsupported origin, missing form, ambiguous mapping, malformed response, or DOM drift. |

## Actions
- Language toggle: changes in-memory locale only.
- Detect: requires user click, exact origin, and returns descriptors without page values.
- Select mapping: only recognized non-protected fields can be selected.
- Fill: requires explicit user click and non-empty user-provided values; never submits.
- Clear/Reset: clears extension-owned state and returns to READY; does not erase webpage values.

## Accessibility and scope
Controls must be keyboard accessible, labeled, and support Arabic RTL and English LTR. No credential or OTP inputs exist in the popup.
