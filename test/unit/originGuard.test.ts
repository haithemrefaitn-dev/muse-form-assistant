import test from 'node:test';
import assert from 'node:assert/strict';
import { isAllowedMuseUrl } from '../../src/shared/originGuard';
test('accepts only exact HTTPS origin',()=>{assert.equal(isAllowedMuseUrl('https://muse.ai/join'),true);for(const u of ['http://muse.ai','https://muse.ai:8443','https://sub.muse.ai','https://evil-muse.ai','https://muse.ai.example.com','https://museaicreator.xyz','chrome://extensions','file:///tmp/x','invalid',undefined])assert.equal(isAllowedMuseUrl(u),false,String(u));});