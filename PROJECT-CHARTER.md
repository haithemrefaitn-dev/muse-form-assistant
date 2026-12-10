# PROJECT CHARTER — Muse Form Assistant (MFA-001)

**Document Version:** 1.0 (Blueprint Baseline)  
**Date:** 2026-12-10  
**Project ID:** MFA-001  
**Mode:** `BLUEPRINT_FIRST`  
**Status:** `REVIEW` (Awaiting Owner Approval)

---

## 1. Mission & Identity

**Muse Form Assistant** is a privacy-first, local-only Chrome / Microsoft Edge browser extension (Manifest V3) designed to assist a single user in filling **one** supported registration form on the official Muse portal (`https://muse.ai/`) during **one** manually initiated browser session.

It is strictly a **user-controlled form-filling assistant**—NOT an account manager, bulk registration bot, credential vault, OTP interceptor, or cloud service.

---

## 2. Immutable Governance Parameters

| Parameter | Requirement |
|---|---|
| **Scope** | `SINGLE_FORM_ASSISTANCE` (`https://muse.ai/` only) |
| **Target Browsers** | Google Chrome, Microsoft Edge (Chromium Manifest V3) |
| **Architecture** | TypeScript + React + Vite local browser extension |
| **Backend / Database / Cloud** | `NONE` |
| **Persistent User Data** | `NONE` (transient in-memory state only) |
| **Accounts per Operation** | `1` |
| **Automatic Submission / Account Creation** | `PROHIBITED` |
| **Human Verification & Final Confirmation** | `REQUIRED` (passwords, OTP, CAPTCHA, legal consent, and final submit remain 100% manual) |
| **Telemetry / Analytics / External Calls** | `PROHIBITED` |
| **Budget** | Zero cost — Free and Open Source (FOSS) dependencies only |

---

## 3. Explicit Exclusions (Out of Scope / Prohibited)

The following capabilities are strictly excluded and will never be implemented:
- Bulk account registration, `BatchRunner`, or account farming.
- Referral redemption automation or invitation automation.
- OTP email polling, MTEX, or temporary mail integrations.
- CAPTCHA solving/bypass, 2FA/OTP interception, or waitlist bypass.
- Proxy rotation, geo-restriction bypass, or browser fingerprint spoofing.
- Session cookie extraction, export, or reuse across accounts.
- Automated form submission or hidden API calls bypassing the official web UI.
- Reuse of code from external/unlicensed repositories (`ztkv/muse.ai-account-manager`, `0xsters/zeez-muse`) or third-party account generators (`museaicreator.xyz`, `museinvitefills.com`).

---

## 4. Roles & Approval Gate

- **Project Owner:** Defines scope, reviews Blueprint, grants explicit approval at Phase B Gate before any production code changes occur.
- **Principal Architect / Engineer / QA:** Audits workspace, authors consistent Blueprint specifications, implements approved P0/P1 items only, executes real verification gates, and packages installable artifacts (`extension/` + `.zip` if supported).

**Approval Gate:** Production source files (`src/`, `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`) remain untouched until the owner explicitly approves this Blueprint.
