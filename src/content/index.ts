import {isProfileKey,type ExtensionMessage,type FieldDescriptor} from '../shared/types';
const marker='__MFA_CONTENT_SCRIPT_READY__';
if (!(globalThis as Record<string,unknown>)[marker]) {
 (globalThis as Record<string,unknown>)[marker]=true;
 const blocked=/password|passcode|one.?time|otp|verification|captcha|consent|terms|privacy|agree|referral|invite|submit/i;
 const patterns:[FieldDescriptor['key'],RegExp][]=[['firstName',/first.?name|given.?name/i],['lastName',/last.?name|family.?name|surname/i],['fullName',/full.?name|display.?name/i],['email',/e.?mail/i],['username',/user.?name|handle/i],['organization',/organization|organisation|company|institution/i]];
 const visible=(e:HTMLElement)=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&e.getClientRects().length>0};
 function describe(e:HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement,i:number):FieldDescriptor{
  const labels=e.labels?Array.from(e.labels).map(x=>x.innerText).join(' '):'';const by=e.getAttribute('aria-labelledby');const hint=[labels,e.getAttribute('aria-label'),by?document.getElementById(by)?.textContent:'',e.getAttribute('autocomplete'),e.getAttribute('placeholder'),e.name,e.id,e instanceof HTMLInputElement?e.type:''].filter(Boolean).join(' ');const id=e.id||e.name||`mfa-${i}`;
  if(!visible(e)||e instanceof HTMLInputElement&&['hidden','password','checkbox','submit','button'].includes(e.type)||blocked.test(hint))return{id,label:hint||'Protected control',key:null,confidence:'protected',required:e.required,reason:'Protected or hidden control'};
  const match=patterns.find(([,p])=>p.test(hint));if(!match||!match[0])return{id,label:hint||e.tagName.toLowerCase(),key:null,confidence:'unrecognized',required:e.required,reason:'No reliable semantic match'};
  return{id,label:hint,key: e.getAttribute('autocomplete')||labels?'high':'medium',confidence:e.getAttribute('autocomplete')||labels?'high':'medium',required:e.required,reason:'Semantic match'};
 }
 const controls=()=>Array.from(document.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>('input,select,textarea'));
 const scan=()=>controls().map(describe);
 chrome.runtime.onMessage.addListener((raw:unknown,sender,reply)=>{if(sender.id!==chrome.runtime.id||!raw||typeof raw!=='object'||!('type'in raw))return;const m=raw as ExtensionMessage;
  if(m.type==='DETECT_FIELDS'){reply({ok:true,fields:scan()});return true}
  if(m.type==='CLEAR_HIGHLIGHTS'){document.querySelectorAll('[data-mfa-highlight]').forEach(n=>{(n as HTMLElement).style.outline='';n.removeAttribute('data-mfa-highlight')});reply({ok:true});return true}
  if(m.type==='FILL_FIELDS'&&Array.isArray(m.fields)){const filled:string[]=[],failed:string[]=[];for(const item of m.fields){if(!item||typeof item.id!=='string'||!isProfileKey(item.key)||typeof item.value!=='string'||item.value.length>254){failed.push('invalid-payload');continue}const target=controls().find((e,i)=>(e.id||e.name||`mfa-${i}`)===item.id);if(!target||!visible(target)||target.disabled){failed.push(item.id);continue}const d=describe(target,0);if(d.key!==item.key||d.confidence==='protected'||d.confidence==='unrecognized'){failed.push(item.id);continue}const setter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(target),'value')?.set;if(!setter){failed.push(item.id);continue}setter.call(target,item.value);target.dispatchEvent(new Event('input',{bubbles:true}));target.dispatchEvent(new Event('change',{bubbles:true}));if(target.value===item.value)filled.push(item.id);else failed.push(item.id)}reply({ok:failed.length===0,filled,failed});return true}
  reply({ok:false,error:'Unsupported message'});return true});
}
