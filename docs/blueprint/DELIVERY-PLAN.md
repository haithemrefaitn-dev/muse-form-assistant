# DELIVERY PLAN — Muse Form Assistant (MFA-001)

**Mode:** Single-approval execution after Phase B Blueprint Approval Gate.

---

## Phase C — Implementation (Post-Approval)

1. **Workspace Cleanup & Config:**
   - Remove `@google/genai`, `express`, `@types/express`, `dotenv`, `motion` from `package.json`.
   - Install `@types/chrome` as devDependency.
   - Update `tsconfig.json` (`strict: true`), `metadata.json` (project name/description), and `vite.config.ts` / `scripts/build-extension.mjs` to output clean MV3 `extension/`.
2. **Core Pure Modules (`src/shared/`):**
   - `types.ts`, `originGuard.ts`, `validator.ts`, `fieldMatcher.ts`, `sessionReducer.ts`, `i18n.ts`.
3. **Content Script (`src/content/`):**
   - `domScanner.ts`, `verificationDetector.ts`, `domFiller.ts`, `index.ts`.
4. **Popup UI (`src/popup/`):**
   - `chromeBridge.ts`, `App.tsx`, `HeaderStatus.tsx`, `UserDataForm.tsx`, `FieldMappingReview.tsx`, `FillSummary.tsx`, `SafeStopBanner.tsx`.
5. **Local Assets & Manifest:**
   - `src/manifest.json` (`activeTab`, `scripting`, strict CSP) + locally generated PNG icons (`16x16`, `48x48`, `128x128`).

## Phase D — Verification

1. Run unit tests (`npx --yes tsx --test test/unit/*.test.ts`).
2. Run strict type check (`npm run lint`) and static privacy/security scan.
3. Build `extension/` (`npm run build`).
4. Run Playwright Chromium tests against `test/e2e/test-form.html` and Popup UI (`TC-01`..`TC-15`).
5. Produce factual `TEST-REPORT.md`, `SECURITY-TEST-REPORT.md`, and `PRIVACY-TEST-REPORT.md`.

## Phase E — Delivery & Packaging

1. Create complete documentation:
   - `README.md` (Arabic & English)
   - `INSTALLATION-GUIDE.md` (No-Code step-by-step for Chrome & Edge `Load Unpacked` + removal)
   - `PRIVACY.md`
   - `LICENSE` (MIT)
   - `CHANGELOG.md`
   - `AGENTS.md`
2. Package `extension/` into `dist/muse-form-assistant-v1.0.0.zip` via `python3 scripts/package-zip.py` and verify archive integrity via `unzip -t`.
3. Deliver final Acceptance Report mapping every Quality Gate (`QG-01`..`QG-10`).
