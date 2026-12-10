import { execFileSync } from 'node:child_process';
import { mkdtemp, cp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
const root=process.cwd(), temp=await mkdtemp(resolve(tmpdir(),'mfa-'));
try { await cp(resolve(root,'dist'),resolve(temp,'muse-form-assistant'),{recursive:true}); execFileSync('zip',['-qr',resolve(root,'dist/muse-form-assistant-v0.1.0.zip'),'muse-form-assistant'],{cwd:temp}); console.log('ZIP created in dist/.'); } finally { await rm(temp,{recursive:true,force:true}); }