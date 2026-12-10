# Installation guide — MFA-001

**Current status:** Do not install as a production tool until the CI workflow passes and the extension is reviewed.

## Build artifact

After the repository CI checks pass, download the workflow artifact named `muse-form-assistant-extension`. Extract it to a folder. The folder containing `manifest.json` is the extension folder.

## Chrome

1. Open Chrome and enter `chrome://extensions` in the address bar.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Select the extracted folder that directly contains `manifest.json`.
5. Pin Muse Form Assistant if desired.
6. Navigate manually to `https://muse.ai` before using the extension.

## Microsoft Edge

1. Open Edge and enter `edge://extensions`.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Select the extracted folder that directly contains `manifest.json`.
5. Navigate manually to `https://muse.ai`.

## Remove

Open the browser's extensions page, locate Muse Form Assistant, and select **Remove**.

## Important limitations

The extension does not create or submit accounts. You must manually enter password and OTP, complete CAPTCHA, review consent, and submit the website form. Clearing or closing the extension does not erase values already entered into the webpage.
