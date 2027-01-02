#!/usr/bin/env node
import {readFile,realpath} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const fail=m=>{throw new Error(m)};
const safe=p=>typeof p==='string' && /^[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*$/.test(p) && p.split('/').every(x=>x!=='.'&&x!=='..');
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const catalogueSizes = new Map([["0.1.0", 16], ["0.2.0", 20], ["0.3.0", 22], ["0.4.0", 23], ["0.5.0", 26], ["0.6.0", 28], ["0.7.0", 30], ["0.8.0", 32], ["0.9.0", 34], ["0.10.0", 35], ["0.11.0", 36], ["0.12.0", 37], ["0.13.0", 38]]);
export function validateManifest(m){
 if(!object(m)||m.schemaVersion!=='0.1.0'||!catalogueSizes.has(m.releaseVersion)||m.releaseStatus!=='discovery-preview'||m.baseUrl!=='https://blui.itssky.co.in')fail('Unsupported manifest or release');
 if(!Array.isArray(m.components)||m.components.length!==catalogueSizes.get(m.releaseVersion)||!object(m.files)||Object.keys(m.files).length!==4||!object(m.resources))fail('Malformed manifest');
 const ids=new Set();
 for(const c of m.components){if(!object(c)||typeof c.id!=='string'||!/^[a-z][a-z-]*$/.test(c.id)||ids.has(c.id)||!['name','kind','summary','componentVersion'].every(k=>typeof c[k]==='string'&&c[k].length)||c.installable!==false||c.status!=='unavailable'||!Array.isArray(c.fileIds)||c.fileIds.length)fail('Invalid preview component');ids.add(c.id)}
 for(const [id,f] of Object.entries(m.files)){if(!safe(id)||!object(f)||f.target!==id||f.href!==`/registry/v${m.releaseVersion}/${id}`||!Number.isSafeInteger(f.size)||f.size<0||f.size>10000000||typeof f.sha256!=='string'||!/^[a-f0-9]{64}$/.test(f.sha256)||!['schema','index'].includes(f.kind)||typeof f.mediaType!=='string')fail('Invalid registry file: '+id)}
 for(const [k,id] of Object.entries({manifestSchema:'schemas/manifest.schema.json',crdSchema:'schemas/component.crd.schema.json',componentIndex:'components.md',llms:'llms.txt'})){if(!Object.hasOwn(m.files,id)||m.resources[k]!==m.files[id].href)fail('Invalid resource: '+k)}
 return m;
}
async function local(root,relative){if(!safe(relative))fail('Unsafe path');const base=await realpath(root);const target=await realpath(path.join(base,relative));if(!target.startsWith(base+path.sep))fail('Path escapes registry');return readFile(target)}
async function remote(relative){const url=new URL(relative,'https://blui.itssky.co.in');if(url.origin!=='https://blui.itssky.co.in')fail('Untrusted origin');const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(15000)});if(!r.ok)fail('HTTP '+r.status);const reader=r.body.getReader();let n=0;const chunks=[];try{while(true){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>10000000)fail('Response too large');chunks.push(value)}}finally{await reader.cancel()}return Buffer.concat(chunks)}
export async function run(args){
 const a=[...args];let root;let json=false;for(let i=0;i<a.length;){if(a[i]==='--registry'){if(root||!a[i+1]||a[i+1].startsWith('--'))fail('Expected one registry directory');root=a[i+1];a.splice(i,2)}else if(a[i]==='--json'){json=true;a.splice(i,1)}else i++}
 const [cmd='help',term,mode,...extra]=a;
 if(cmd==='help'||cmd==='--help')return 'BLUI CLI 0.13.0-preview\nlist | search QUERY | inspect ID | validate | add ID --dry-run | add ID --apply\nOptions: --registry DIRECTORY (offline), --json\nInstallation is disabled for discovery previews.';
 if(extra.length||!['list','search','inspect','validate','add'].includes(cmd)||(['list','validate'].includes(cmd)&&term!==undefined)||(['search','inspect'].includes(cmd)&&(!term||mode!==undefined))||(cmd==='add'&&(!term||!['--dry-run','--apply'].includes(mode))))fail('Invalid arguments; use --help');
 const load=p=>root?local(root,p.replace(/^\//,'')):remote(p);
 const m=validateManifest(JSON.parse(await load('/manifest.json')));
 const format=x=>json?JSON.stringify(x,null,2):Array.isArray(x)?x.map(c=>`${c.id}\t${c.status}\t${c.summary}`).join('\n'):JSON.stringify(x,null,2);
 if(cmd==='list')return format(m.components);
 if(cmd==='search')return format(m.components.filter(c=>[c.id,c.name,c.kind,c.summary].join(' ').toLowerCase().includes(term.toLowerCase())));
 if(cmd==='validate'){for(const f of Object.values(m.files)){const b=await load(f.href);if(b.length!==f.size||createHash('sha256').update(b).digest('hex')!==f.sha256)fail('Integrity mismatch: '+f.target)}return format({valid:true,release:m.releaseVersion,files:Object.keys(m.files).length,components:m.components.length,installable:0})}
 const c=m.components.find(c=>c.id===term);if(!c)fail('Unknown component: '+term);
 if(cmd==='inspect')return format(c);
 fail(`${c.id} is not installable in ${m.releaseStatus}; no files written (${mode})`);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){try{console.log(await run(process.argv.slice(2)))}catch(e){console.error('BLUI: '+e.message);process.exitCode=1}}
