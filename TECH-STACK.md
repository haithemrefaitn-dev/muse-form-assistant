# TECH STACK — Muse Form Assistant (MFA-001)

**Verified Official Documentation Baseline (Checked 2026-12-10):**
- Chrome Extensions Manifest V3 (`developer.chrome.com/docs/extensions/reference/manifest`)
- React 19 (`19.3.1`), TypeScript (`7.0.2`), Vite (`8.4.2`), Tailwind CSS (`4.3.5`)
- Node.js `v22.23.5` built-in test runner (`node:test`) + `tsx` (`4.23.15`)
- `playwright-cli` (`0.1.22`) pre-installed for local browser verification

---

## 1. Selected Stack by Layer

| Layer | Selected Technology | Version | Purpose | Why Minimal & Compliant |
|---|---|---|---|---|
| **Platform Standard** | Chrome / Edge Manifest V3 | MV3 | Browser extension runtime | Official standard for Chrome & Microsoft Edge; enforces strict CSP (no remote scripts, no `eval`). |
| **UI Framework** | React + ReactDOM | `19.3.1` | Lightweight bilingual Popup UI | Already installed; clean state reset on unmount/close reinforces zero persistence. |
| **Language** | TypeScript (`strict: true`) | `7.0.2` | Type-safe UI, matcher, and messaging | Prevents runtime mapping bugs; enforces strict message contracts. |
| **Styling** | Tailwind CSS v4 + `@tailwindcss/vite` | `4.3.5` | Responsive RTL/LTR styling | Zero runtime overhead; logical CSS (`dir="rtl"` / `dir="ltr"`). |
| **Icons** | `lucide-react` | `0.546.0` | Status & action icons | Tree-shakeable ISC-licensed SVG icons; no external icon CDN. |
| **Build Tool** | Vite + esbuild | `8.4.2` / `0.25.12` | Multi-entry build (`popup` + `content` IIFE) | Produces clean unpacked `extension/` folder with local bundled JS/CSS only. |
| **Unit Testing** | `node:test` + `tsx` | Node 22 / `4.23.15` | Pure logic tests (validation, matching, origin guard, state) | Zero test-framework bloat; fast deterministic execution. |
| **Browser Testing** | `playwright-cli` + Chromium | `0.1.22` | Local synthetic form E2E tests | Pre-installed in workspace; zero external network usage. |
| **Packaging** | Python 3 `zipfile` | Python `3.11.2` | Create installable `.zip` archive from `extension/` | Built-in container tool; zero extra npm dependency. |

---

## 2. Explicitly Rejected Technologies

| Rejected Technology | Reason |
|---|---|
| Express / Node.js server / Fastify | Violates `backend: NONE` governance rule. |
| PostgreSQL / SQLite / Turso / Redis / IndexedDB / `chrome.storage` / `localStorage` | Violates `database: NONE` and `persistent_form_data: PROHIBITED`. |
| `@google/genai` or any AI API | Violates `No AI API`, zero-cost, and zero-external-transmission rules. |
| `motion` (Framer Motion) | Unnecessary bundle weight for a minimal form utility. |
| `puppeteer` / `selenium` / proxy libraries | Out-of-scope automation bloat; local tests use pre-installed `playwright-cli`. |
| Plasmo / WXT frameworks | Unnecessary abstraction layer over standard Vite + TypeScript MV3 build. |
