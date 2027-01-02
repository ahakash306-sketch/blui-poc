#!/usr/bin/env python3
"""Build a discovery-only registry. Installation publication is deliberately gated."""
import argparse, hashlib, json, re, shutil, subprocess, sys, tempfile
from pathlib import Path
from jsonschema import Draft202012Validator
BASE='https://blui.itssky.co.in'
VERSION='0.13.0'
IDS='accordion accordion-group alert alert-dialog app-shell aspect-ratio avatar box button calendar checkbox checkbox-group container content-section divider drag-drop flex grid grid-item infinite-scroll input page-footer page-header page-layout panel-group radio-group resizable-panel resize-handle responsive-visibility scroll-area section-header select signup spacer stack sticky-container switch virtualised-list'.split()
def dump(p,obj):
    p.parent.mkdir(parents=True,exist_ok=True); p.write_text(json.dumps(obj,indent=2,sort_keys=True)+'\n')
def build(root,out):
    root=root.resolve(); out=out.resolve()
    if out.exists(): raise ValueError('Output must not exist; immutable staging only')
    subprocess.run([sys.executable,str(root/'scripts/validate-agentic.py')],cwd=root,check=True)
    records=[json.loads((root/f'agentic/components/{i}/component.crd.json').read_text()) for i in IDS]
    if any(d['publication']['eligible'] for d in records): raise ValueError('Installable release pipeline not enabled; review separately')
    schema=json.loads((root/'agentic/schemas/manifest.schema.json').read_text())
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out.parent) as tmp:
        stage=Path(tmp)/'site'; prefix=f'registry/v{VERSION}'; release=stage/prefix; release.mkdir(parents=True)
        files={}
        def add(rel,data,kind,media):
            p=release/rel; p.parent.mkdir(parents=True,exist_ok=True); p.write_bytes(data)
            href='/'+prefix+'/'+rel
            files[rel]={'href':href,'target':rel,'size':len(data),'sha256':hashlib.sha256(data).hexdigest(),'mediaType':media,'kind':kind}
            return href
        resources={}
        for key,name in [('manifestSchema','manifest.schema.json'),('crdSchema','component.crd.schema.json')]:
            resources[key]=add('schemas/'+name,(root/'agentic/schemas'/name).read_bytes(),'schema','application/json')
        # Only curated catalogue metadata is public. Raw CRDs, source and skills remain private until review.
        entries=[{'id':d['id'],'name':d['name'],'kind':d['kind'],'status':'unavailable','componentVersion':d['componentVersion'],'summary':d['purpose'],'installable':False,'fileIds':[]} for d in records]
        index='# BLUI component registry\n\nDiscovery preview only. No installable agentic components are released. Existing developer downloads are separate.\n\n'+''.join(f"- **{e['name']}** (`{e['id']}`): {e['summary']}\n" for e in entries)
        resources['componentIndex']=add('components.md',index.encode(),'index','text/markdown')
        llms=f'# BLUI\n\nDiscovery preview. No agentic installable release yet.\n\n- [Manifest]({BASE}/{prefix}/manifest.json)\n- [Catalogue]({BASE}/{prefix}/components.md)\n- [CRD schema]({BASE}/{prefix}/schemas/component.crd.schema.json)\n'
        resources['llms']=add('llms.txt',llms.encode(),'index','text/plain')
        manifest={'schemaVersion':'0.1.0','releaseVersion':VERSION,'baseUrl':BASE,'releaseStatus':'discovery-preview','resources':resources,'components':entries,'files':files}
        Draft202012Validator(schema).validate(manifest)
        dump(release/'manifest.json',manifest)
        for name in ('manifest.json','components.md','llms.txt'): shutil.copyfile(release/name,stage/name)
        verify(stage)
        stage.rename(out)
def verify(out):
    manifest=json.loads((out/'manifest.json').read_text()); prefix=f'registry/v{VERSION}/'; release=out/prefix
    schema=json.loads((release/'schemas/manifest.schema.json').read_text()); Draft202012Validator(schema).validate(manifest)
    expected=set()
    for key,d in manifest['files'].items():
        if not re.fullmatch(r'[a-zA-Z0-9_-]+(?:[./][a-zA-Z0-9_-]+)*',key) or '..' in key or d['target']!=key or d['href']!='/'+prefix+key: raise ValueError('Unsafe descriptor')
        p=release/key
        if p.is_symlink() or not p.resolve().is_relative_to(release.resolve()): raise ValueError('Unsafe path')
        data=p.read_bytes(); expected.add(key)
        if len(data)!=d['size'] or hashlib.sha256(data).hexdigest()!=d['sha256']: raise ValueError('Integrity mismatch: '+key)
    if set(manifest['resources'].values())!={d['href'] for d in manifest['files'].values()}: raise ValueError('Resource mismatch')
    if sorted(e['id'] for e in manifest['components'])!=IDS: raise ValueError('Catalogue mismatch')
    if {p.relative_to(release).as_posix() for p in release.rglob('*') if p.is_file()}!=expected|{'manifest.json'}: raise ValueError('Unexpected release files')
    for name in ('manifest.json','components.md','llms.txt'):
        if (out/name).read_bytes()!=(release/name).read_bytes(): raise ValueError('Alias mismatch')
if __name__=='__main__':
    p=argparse.ArgumentParser(); p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]); p.add_argument('--out',type=Path,required=True); p.add_argument('--verify',action='store_true'); a=p.parse_args(); verify(a.out) if a.verify else build(a.root,a.out)
