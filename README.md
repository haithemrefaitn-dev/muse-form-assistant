# Muse Form Assistant (MFA-001)

A local Chrome / Microsoft Edge Manifest V3 extension blueprint and implementation workspace.

## Scope

- Assists with one user-directed form on the exact origin `https://muse.ai`.
- Fills only non-secret fields explicitly reviewed by the user.
- Password, OTP, CAPTCHA, consent, and final submission remain manual.
- No backend, database, telemetry, external runtime requests, or persistent registration-data storage.

## Security boundary

The extension must reject all origins except `https://muse.ai`, including subdomains and alternate ports. It must fail closed on ambiguous fields or DOM changes. Clearing extension state does not erase values already entered into the webpage.

## Development status

The corrected blueprint is on `fix/security-blueprint-v1`. Production implementation and test execution are tracked separately. Do not interpret planned test cases as passing tests. See `docs/blueprint/BLUEPRINT-STATE.md` and `docs/blueprint/TEST-STRATEGY.md`.

## Local development

Requires a supported Node.js version compatible with the Vite version in package.json.

- `npm install`
- `npm run typecheck`
- `npm test`
- `npm run build`

The current repository may not yet contain the complete extension source or test suites. Commands that depend on missing files are expected to remain pending until implementation is complete.

## Privacy

Do not enter passwords or OTPs into the extension. Review the full data-lifecycle disclosure in `docs/blueprint/SECURITY-AND-PRIVACY.md`.
