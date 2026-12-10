# ADR-001: TECHNOLOGY AND ARCHITECTURE SELECTION

**Status:** Proposed for Owner Approval  
**Date:** 2026-12-10  
**Project:** MFA-001 (Muse Form Assistant)

---

## 1. Context
We need the smallest, safest, zero-cost architecture for a Chrome/Microsoft Edge Manifest V3 extension that assists one user in filling one registration form on `https://muse.ai/` with zero persistence, zero backend, and strict human control.

## 2. Options Evaluated

### Decision A: Extension UI Surface (Popup vs. Side Panel)
| Option | Permissions Needed | Browser Parity (Chrome/Edge) | Persistence Risk | Verdict |
|---|---|---|---|---|
| **Option A1: Toolbar Popup (`action.default_popup`)** | `activeTab`, `scripting` | Identical across Chrome & Edge | Very low (closing popup destroys JS heap automatically) | **SELECTED** |
| Option A2: Side Panel (`side_panel`) | Adds `sidePanel` permission | Supported in modern Chrome/Edge, requires extra service worker behavior | Stays open across tab switches, requiring extra tab-change listeners | Rejected (unnecessary permission & complexity) |

### Decision B: Script Injection Model (`activeTab + scripting` vs. `host_permissions + content_scripts`)
| Option | Install Warnings | Scope Control | Verdict |
|---|---|---|---|
| **Option B1: `activeTab` + `scripting` (On-Demand Injection)** | Minimal permission prompt; zero blanket site access | Only runs when user clicks toolbar icon AND `originGuard` confirms `https://muse.ai` | **SELECTED** |
| Option B2: Static `content_scripts` + `host_permissions` | Triggers domain-access install warning; injects script into every Muse page load even when assistant is unused | Always active on matched domain | Rejected (exceeds least-privilege principle) |

### Decision C: Extension Bundling (Vite + esbuild vs. Plasmo/WXT)
| Option | Extra Dependencies | Control over `manifest.json` & CSP | Verdict |
|---|---|---|---|
| **Option C1: Existing Vite + React + TypeScript + esbuild** | Zero extra framework dependencies (only add `@types/chrome`) | 100% explicit, inspectable `manifest.json` and IIFE `content.js` | **SELECTED** |
| Option C2: Plasmo / WXT | Adds large framework dependency trees and magic manifest generation | Less transparent | Rejected (violates minimal dependency rule) |

## 3. Consequences
- Positive: Minimal permissions (`activeTab`, `scripting`), zero background service worker, clean modular TypeScript, fast builds, zero cost.
- Trade-off: Because Popup closes when focus shifts to the webpage, the user clicks `Fill Form` once inside the Popup, views the summary, and then clicks onto the Muse page to enter their password, solve any verification, and submit manually. (If they re-open the Popup, transient state starts clean per `REQ-P-008`.)
