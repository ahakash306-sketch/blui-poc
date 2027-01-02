import {test} from 'node:test';import assert from 'node:assert/strict';import {run,validateManifest} from '../cli/blui.mjs';import {readFile,mkdtemp,cp,writeFile,rm,symlink} from 'node:fs/promises';import {tmpdir} from 'node:os';import path from 'node:path';
const root=new URL('../preview/',import.meta.url).pathname;const call=(...args)=>run([...args,'--registry',root,'--json']);const manifest=()=>readFile(path.join(root,'manifest.json'),'utf8').then(JSON.parse);
test('list 38',async()=>assert.equal(JSON.parse(await call('list')).length,38));
test('search',async()=>assert.equal(JSON.parse(await call('search','Button'))[0].id,'button'));
test('inspect',async()=>assert.equal(JSON.parse(await call('inspect','button')).installable,false));
test('verify all four files',async()=>assert.equal(JSON.parse(await call('validate')).files,4));
test('dry run blocked',async()=>assert.rejects(call('add','button','--dry-run'),/not installable/));
test('apply blocked',async()=>assert.rejects(call('add','button','--apply'),/no files written/));
test('unknown component',async()=>assert.rejects(call('inspect','fake'),/Unknown/));
test('explicit mode required',async()=>assert.rejects(call('add','button'),/Invalid arguments/));
test('bad version',async()=>{const m=await manifest();m.releaseVersion='9';assert.throws(()=>validateManifest(m))});
test('duplicate component',async()=>{const m=await manifest();m.components[1]=m.components[0];assert.throws(()=>validateManifest(m))});
test('traversal',async()=>{const m=await manifest();m.files['llms.txt'].href='/registry/v0.13.0/../../secret';assert.throws(()=>validateManifest(m))});
test('forged installable flag',async()=>{const m=await manifest();m.components[0].installable=true;assert.throws(()=>validateManifest(m))});
test('tampered file',async()=>{const d=await mkdtemp(path.join(tmpdir(),'blui-'));try{await cp(root,d,{recursive:true});await writeFile(path.join(d,'registry/v0.13.0/llms.txt'),'tampered');await assert.rejects(run(['validate','--registry',d]),/Integrity mismatch/)}finally{await rm(d,{recursive:true,force:true})}});
test('symlink escape',async()=>{const d=await mkdtemp(path.join(tmpdir(),'blui-'));try{await symlink(path.join(root,'manifest.json'),path.join(d,'manifest.json'));await assert.rejects(run(['list','--registry',d]),/escapes/)}finally{await rm(d,{recursive:true,force:true})}});
test('help',async()=>assert.match(await run(['--help']),/Installation is disabled/));

test('discover layout components', async () => {
  const entries = JSON.parse(await call('search', 'layout'))
  for (const id of ['box', 'flex', 'grid', 'grid-item', 'divider', 'spacer', 'scroll-area', 'panel-group', 'resizable-panel', 'resize-handle', 'aspect-ratio', 'sticky-container', 'app-shell', 'page-layout', 'page-header', 'section-header', 'page-footer', 'content-section', 'responsive-visibility', 'virtualised-list', 'infinite-scroll', 'drag-drop']) {
    assert.ok(entries.some(entry => entry.id === id))
    assert.equal(JSON.parse(await call('inspect', id)).installable, false)
  }
})
