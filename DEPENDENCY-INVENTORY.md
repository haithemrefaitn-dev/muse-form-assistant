# DEPENDENCY INVENTORY — Muse Form Assistant (MFA-001)

**Policy:** Minimal dependency tree; FOSS licenses only; zero runtime network dependencies; zero API keys.

---

## 1. Runtime / Bundled Dependencies (Target Post-Approval)

*Note: For a Chrome Extension built with Vite, `react`, `react-dom`, and `lucide-react` are bundled locally into `extension/assets/` at build time. Zero external CDNs or runtime packages are fetched.*

| Package | Version | License | Role |
|---|---|---|---|
| `react` | `^19.0.1` (`19.3.1`) | MIT | Popup component UI rendering |
| `react-dom` | `^19.0.1` (`19.3.1`) | MIT | DOM mounting for `popup.html` |
| `lucide-react` | `^0.546.0` (`0.546.0`) | ISC | Tree-shaken status/action UI icons |

---

## 2. Build & Development Dependencies (Target Post-Approval)

| Package | Version | License | Role | Action Needed |
|---|---|---|---|---|
| `vite` | `^8.3.0` (`8.4.2`) | MIT | Extension build orchestrator | Keep |
| `@vitejs/plugin-react` | `^6.1.1` (`6.3.1`) | MIT | React JSX compiler | Keep |
| `@tailwindcss/vite` | `^4.3.3` (`4.3.5`) | MIT | Tailwind v4 Vite plugin | Keep |
| `tailwindcss` | `^4.3.3` (`4.3.5`) | MIT | CSS generation | Keep |
| `autoprefixer` | `^10.4.21` (`10.7.1`) | MIT | CSS vendor prefixing | Keep |
| `esbuild` | `^0.25.0` (`0.25.12`) | MIT | Content script standalone IIFE bundling | Keep |
| `typescript` | `^7.0.2` (`7.0.2`) | Apache-2.0 | Strict static type checking | Keep |
| `tsx` | `^4.21.0` (`4.23.15`) | MIT | Running TypeScript unit tests (`node:test`) | Keep |
| `@types/node` | `^22.14.0` (`22.20.8`) | MIT | Node types for build scripts & unit tests | Keep |
| `@types/react` | `^19.3.0` (`19.3.3`) | MIT | React type definitions | Keep |
| `@types/react-dom` | `^19.3.0` (`19.3.0`) | MIT | ReactDOM type definitions | Keep |
| `@types/chrome` | `^0.0.295` (or latest DefinitelyTyped) | MIT | Official Chrome MV3 API TypeScript definitions (`chrome.tabs`, `chrome.scripting`, `chrome.runtime`) | **Install in Phase C** |

---

## 3. Dependencies Scheduled for Removal in Phase C

| Package | Current Version | License | Reason for Removal |
|---|---|---|---|
| `@google/genai` | `^2.4.0` | Apache-2.0 | Prohibited AI API / key dependency |
| `express` | `^4.21.2` | MIT | Prohibited backend HTTP server |
| `@types/express` | `^4.17.21` | MIT | Unused server types |
| `dotenv` | `^17.2.3` | BSD-2-Clause | Unused server `.env` loader |
| `motion` | `^12.23.24` | MIT | Unnecessary animation runtime overhead |

---

## 4. Non-NPM System Tools Used (Zero Cost, Container Built-In)

| Tool | Version | License / Source | Role |
|---|---|---|---|
| `node` | `v22.23.5` | MIT | Build scripts and `node:test` runner |
| `playwright-cli` | `0.1.22` | Apache-2.0 | Automated Chromium testing against local synthetic HTML form |
| `python3` (`zipfile`) | `3.11.2` | PSF License | Creating distributable `muse-form-assistant.zip` package |
