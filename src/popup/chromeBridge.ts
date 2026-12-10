import {isAllowedMuseUrl} from '../shared/originGuard';import type {ExtensionMessage} from '../shared/types';
export async function museTab():Promise<chrome.tabs.Tab>{const [tab]=await chrome.tabs.query({active:true,lastFocusedWindow:true});if(!tab?.id||!isAllowedMuseUrl(tab.url))throw new Error('Open the official https://muse.ai page first.');return tab}
export async function sendMuse<T>(message:ExtensionMessage):Promise<T>{const tab=await museTab();await chrome.scripting.executeScript({target:{tabId:tab.id!},files:['content.js']});return await chrome.tabs.sendMessage(tab.id!,message) as T}
