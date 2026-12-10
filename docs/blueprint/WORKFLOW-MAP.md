# WORKFLOW MAP — Muse Form Assistant (MFA-001)

---

## 1. End-to-End Single-Session State Machine

```text
                     +-------------------+
                     |       Ready       | <--- Initial / Reset (ACT-08)
                     +---------+---------+
                               |
                  [User clicks Start / Detect Fields (ACT-02, ACT-04)]
                               |
                +--------------+--------------+
                | Origin !== https://muse.ai  | Origin === https://muse.ai
                v                             v
      +---------+---------+         +---------+---------+
      |       Error       |         |     Detecting     |
      | (Unsupported URL) |         +---------+---------+
      +-------------------+                   |
                                    [DOM Scan Complete]
                                              |
                +-----------------------------+-----------------------------+
                | Verification/CAPTCHA        | Fields detected             | Unexpected DOM / No form
                | blocks form immediately     |                             |
                v                             v                             v
      +---------+---------+         +---------+---------+         +---------+---------+
      | Needs User Action |         | Review Mappings   |         |       Error       |
      | (Manual Gate)     |         | (Ready to Fill)   |         | (Safe Stop)       |
      +-------------------+         +---------+---------+         +-------------------+
                                              |
                               [User reviews (ACT-05) & clicks Fill Form (ACT-06)]
                                              |
                +-----------------------------+-----------------------------+
                | DOM drifted / Validation    | Fill verified & verification| Fill verified & no gate
                | error                       | / consent / password remains|
                v                             v                             v
      +---------+---------+         +---------+---------+         +---------+---------+
      |       Error       |         | Needs User Action |         |      Filled       |
      | (Safe Stop)       |         | (Manual Password/ |         | (Review & Submit  |
      +-------------------+         | OTP/CAPTCHA/Submit|         |  Manually)        |
                                    +---------+---------+         +---------+---------+
                                              |                             |
                                              +--------------+--------------+
                                                             |
                                            [User confirms or clicks Clear Session (ACT-07)]
                                                             v
                                                   +---------+---------+
                                                   |     Completed     |
                                                   | (Memory Wiped)    |
                                                   +-------------------+
```

---

## 2. Step-by-Step User Journey

1. **Manual Navigation:** User opens Chrome/Edge and navigates manually to `https://muse.ai/`.
2. **Manual Activation (`ACT-02`):** User clicks the Muse Form Assistant toolbar icon. Extension opens Popup (`SCR-01`) in `Ready` state, verifies active tab origin (`https://muse.ai`), and shows Connection Status (`Connected: muse.ai` or `Unsupported Origin`).
3. **Transient Data Entry (`ACT-03`):** User enters desired registration profile fields in `SCR-02` (First Name, Last Name, Display Name, Email, Username, Role/Organization — strictly no passwords or OTPs). Values are validated locally in memory.
4. **Field Detection (`ACT-04`):** User clicks `Detect Fields`. Popup injects `content.js` on demand via `chrome.scripting.executeScript` and requests `DETECT_FIELDS`. Content script scans visible form inputs, identifies semantic matches + confidence + protected/verification controls, and returns descriptors (never returning existing page password values).
5. **Mapping Review (`ACT-05`):** Popup renders `SCR-03` showing:
   - Matched fields (with confidence badge & source cue, e.g., `<label> "Email address"`),
   - Unrecognized/unsupported fields (explicitly flagged, never filled),
   - Protected human-only fields detected on page (e.g., Password, Consent Checkbox, CAPTCHA, Submit button).
   User can toggle individual matched fields ON/OFF before filling.
6. **Controlled Fill (`ACT-06`):** User clicks `Fill Form`. Content script re-verifies each target element is still present, visible, enabled, and matches its scanned descriptor (DOM drift check `REQ-F-015`). It dispatches standard `input`/`change` events for confirmed fields, reads back `.value` to verify, and **never** touches password, OTP, consent, CAPTCHA, or submit elements.
7. **Human Handoff (`SCR-04`):** Extension displays the Fill Summary (`Filled` or `Needs User Action`) instructing the user to manually enter their password, complete any CAPTCHA/OTP/terms consent, and click the page's Submit button themselves.
8. **Session Wipe (`ACT-07` / `ACT-08`):** User clicks `Clear Session` (or `Reset`) to zero all in-memory values and return to `Ready`. Closing the popup also destroys the popup's ephemeral React memory.
