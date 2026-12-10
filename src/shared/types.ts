export const PROFILE_KEYS = ['firstName','lastName','fullName','email','username','organization'] as const;
export type ProfileKey = typeof PROFILE_KEYS[number];
export type Profile = Record<ProfileKey,string>;
export type FieldDescriptor = {id:string;label:string;key:ProfileKey|null;confidence:'high'|'medium'|'unrecognized'|'protected';required:boolean;reason:string};
export type ExtensionMessage = {type:'DETECT_FIELDS'}|{type:'FILL_FIELDS';fields:Array<{id:string;key:ProfileKey;value:string}>}|{type:'CLEAR_HIGHLIGHTS'};
export const emptyProfile = ():Profile => ({firstName:'',lastName:'',fullName:'',email:'',username:'',organization:''});
export function isProfileKey(v:unknown):v is ProfileKey{return typeof v==='string'&&(PROFILE_KEYS as readonly string[]).includes(v)}
