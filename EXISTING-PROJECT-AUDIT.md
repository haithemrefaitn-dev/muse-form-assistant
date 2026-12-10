# EXISTING PROJECT AUDIT — Muse Form Assistant (MFA-001)

**Audit Date:** 2026-12-10  
**Scope:** Full inspection of active workspace files, installed packages, configuration, and external reference status.  
**Rule:** Only verified filesystem and tool outputs are recorded as facts.

---

## 1. Actual Workspace File Tree

Inspected on 2026-12-10 via filesystem listing:

| Path | Type | Status in Current Starter | Planned Action (Post-Approval) | Rationale |
|---|---|---|---|---|
| `/.env.example` | Config | Contains `GEMINI_API_KEY` and `APP_URL` template | **Archive / Mark N/A** (or remove unused AI Studio placeholders if not required by platform preview) | No AI keys or server URLs are used by the extension (`REQ-P-010`, Phase 4). |
| `/.gitignore` | Config | Standard ignores (`node_modules/`, `dist/`, `*.log`, `.env*`) | **Keep & Extend** (add `extension-dist` / temporary test outputs if needed; keep `extension/` tracked or cleanly built) | Prevents committing build caches and logs. |
| `/bun.lock` | Lockfile | Present in root | **Keep / Sync** if npm/bun lock changes | Reproducible dependency resolution. |
| `/index.html` | HTML Entry | Placeholder `"My Google AI Studio App"` | **Replace / Repurpose** (or move popup entry to `src/popup/index.html` & keep root `index.html` synced if previewed) | Needs extension popup entry (`popup.html`) and updated title/meta. |
| `/metadata.json` | Platform Meta | Empty `name`/`description`; `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` | **Update Name/Description**; note platform metadata constraint | Extension does not use Gemini API (`No AI`). |
| `/package.json` | Manifest | `"name": "react-example"`, includes `express`, `@google/genai`, `dotenv`, `motion` | **Modify** (remove out-of-scope packages, add `@types/chrome`, update scripts for extension build & tests) | Eliminate server/AI/bloat dependencies. |
| `/src/App.tsx` | React Component | Empty stub (`return <div></div>;`) | **Replace** with modular Popup UI (`src/popup/App.tsx` + components) | Starter placeholder has zero domain functionality. |
| `/src/index.css` | Stylesheet | `@import "tailwindcss";` | **Keep & Extend** (RTL/LTR support, contrast tokens, popup layout sizing) | Reusable Tailwind v4 base. |
| `/src/main.tsx` | Entry Point | Mounts `<App />` | **Replace / Move** to `src/popup/main.tsx` | Extension popup entry point. |
| `/tsconfig.json` | TypeScript Config | `strict` mode NOT enabled (`noEmit: true`) | **Modify** (enable `"strict": true`, `"noUnusedLocals": true`, `"noUnusedParameters": true`, include `chrome` types) | Required for Quality Gate `QG-01`. |
| `/vite.config.ts` | Build Config | Web SPA Vite config with `copy-unbundled-src-assets` | **Modify** to build Manifest V3 extension (`extension/` directory: popup, content script, manifest, icons) | Required for Chrome/Edge `Load Unpacked`. |

---

## 2. Current Dependencies Audit (`package.json` vs `node_modules`)

| Package | Declared | Installed | License | Verdict | Justification |
|---|---|---|---|---|---|
| `@google/genai` | `^2.4.0` | `2.32.0` | Apache-2.0 | **REMOVE (Out of Scope)** | Prohibited external AI API dependency. |
| `express` | `^4.21.2` | `4.22.3` | MIT | **REMOVE (Out of Scope)** | Prohibited backend server. |
| `@types/express` | `^4.17.21` | `4.17.25` | MIT | **REMOVE (Out of Scope)** | Unused without Express. |
| `dotenv` | `^17.2.3` | `17.4.2` | BSD-2-Clause | **REMOVE (Out of Scope)** | No server environment variables needed. |
| `motion` | `^12.23.24` | `12.43.0` | MIT | **REMOVE (Unnecessary Bloat)** | CSS transitions suffice; keeps extension bundle minimal. |
| `react` | `^19.0.1` | `19.3.1` | MIT | **KEEP** | Approved UI framework. |
| `react-dom` | `^19.0.1` | `19.3.1` | MIT | **KEEP** | Required for React DOM rendering. |
| `lucide-react` | `^0.546.0` | `0.546.0` | ISC | **KEEP** | Lightweight tree-shakeable icons for clear status cues. |
| `@tailwindcss/vite` | `^4.3.3` | `4.3.5` | MIT | **KEEP** | Styling pipeline for lightweight popup UI. |
| `tailwindcss` | `^4.3.3` | `4.3.5` | MIT | **KEEP** | Utility-first styling with RTL/LTR support. |
| `autoprefixer` | `^10.4.21` | `10.7.1` | MIT | **KEEP / Optional** | Already installed; CSS compatibility. |
| `@vitejs/plugin-react` | `^6.1.1` | `6.3.1` | MIT | **KEEP** | Vite React JSX transform. |
| `vite` | `^8.3.0` | `8.4.2` | MIT | **KEEP** | Approved build system. |
| `esbuild` | `^0.25.0` | `0.25.12` | MIT | **KEEP** | Bundler dependency / content script bundling. |
| `tsx` | `^4.21.0` | `4.23.15` | MIT | **KEEP** | Executes TypeScript unit tests via `node:test`. |
| `typescript` | `^7.0.2` | `7.0.2` | Apache-2.0 | **KEEP** | Approved language & strict type-checker. |
| `@types/node` | `^22.14.0` | `22.20.8` | MIT | **KEEP (dev)** | Needed for Vite config, build scripts, and `node:test`. |
| `@types/react` | `^19.3.0` | `19.3.3` | MIT | **KEEP (dev)** | React TypeScript definitions. |
| `@types/react-dom` | `^19.3.0` | `19.3.0` | MIT | **KEEP (dev)** | ReactDOM TypeScript definitions. |

---

## 3. Environment Capabilities Verified

- **Node.js:** `v22.23.5` (supports `node:test` natively)
- **npm:** `10.9.9`
- **Playwright CLI:** `/usr/local/bin/playwright-cli` (`0.1.22`) pre-installed
- **Python:** `3.11.2` (available for deterministic `zipfile` packaging of `extension/` since standalone `zip` binary is not installed; `unzip` is installed at `/usr/bin/unzip`)
- **Baseline `npm run lint` (`tsc --noEmit`):** Exits `0` on untouched starter template.

---

## 4. Reference Sources & License Audit

The prior reference URLs cited in the project brief were evaluated against Source-of-Truth and Licensing rules:
1. `https://github.com/ztkv/muse.ai-account-manager` — Not publicly indexed with a clear OSI-approved license at audit time (2026-12-10); community references indicate multi-account management, batch checking, token redemption, and cookie storage. **Rejected:** No clear license and violates Phase 3 exclusions.
2. `https://github.com/0xsters/zeez-muse` — Not publicly indexed with verifiable source/license at audit time (2026-12-10). **Rejected:** Unverified license and out-of-scope automation domain.
3. `https://museaicreator.xyz/index` — Third-party external website. **Rejected:** Explicitly prohibited by Phase 7 (`https://muse.ai/` only).
4. `https://museinvitefills.com/` — Third-party invite/account website. **Rejected:** Explicitly prohibited by Phase 3 & Phase 7.

**Official Muse References Verified (2026-12-10):**
- Official portal: `https://muse.ai/` (Meta's Muse AI agent portal; subject to Meta Terms `https://www.meta.com/legal/terms/`, Meta Privacy Policy `https://www.meta.com/legal/privacy/`, and Muse Supplemental Terms).
- Note: Live DOM structure of the Muse signup/registration flow behind login/availability gates cannot be verified without interactive user access; therefore, field matching must rely on semantic accessibility inspection and fail safely on unknown structures (`REQ-F-015`, `REQ-F-016`).

---

## 5. Summary of Gaps in Current Starter

1. Zero extension files (`manifest.json`, popup, content script, icons) exist yet.
2. `package.json` contains unused server/AI packages (`express`, `@google/genai`, `dotenv`, `motion`).
3. `tsconfig.json` does not enforce `strict: true`.
4. No unit tests, synthetic test HTML form, or Playwright verification scripts exist yet.
