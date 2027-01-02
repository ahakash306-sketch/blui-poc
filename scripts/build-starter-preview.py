#!/usr/bin/env python3
"""Build a private, review-only starter pack from explicit allowlists."""
import argparse, hashlib, json, subprocess, sys, zipfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
IDS='accordion accordion-group alert alert-dialog app-shell aspect-ratio avatar box button calendar checkbox checkbox-group container content-section divider drag-drop flex grid grid-item infinite-scroll input page-footer page-header page-layout panel-group radio-group resizable-panel resize-handle responsive-visibility scroll-area section-header select signup spacer stack sticky-container switch virtualised-list'.split()
REFS='component-selection composition figma-mapping implementation-validation install-and-update interaction-accessibility tokens-and-foundations'.split()
def build(out):
    subprocess.run([sys.executable,str(ROOT/'scripts/validate-agentic.py')],cwd=ROOT,check=True)
    files={}
    def add(src,dst=None):
        p=ROOT/src
        if not p.is_file() or p.is_symlink() or not p.resolve().is_relative_to(ROOT): raise ValueError(src)
        files[dst or src]=p.read_bytes()
    for i in IDS:
        base=f'agentic/components/{i}'
        for n in ['component.crd.json','COMPONENT.md']: add(f'{base}/{n}')
        d=json.loads(files[f'{base}/component.crd.json'])
        if d['publication']['eligible']: raise ValueError('Preview builder does not support approved releases')
        for p in sorted((ROOT/base/'examples').glob('*.tsx')): add(p.relative_to(ROOT).as_posix())
    for n in ['component.crd.schema.json','manifest.schema.json']: add('agentic/schemas/'+n)
    add('agentic/skills/blui-use/SKILL.md')
    for n in REFS: add('agentic/skills/blui-use/references/'+n+'.md')
    add('agentic/skills/CONSUMER_SETUP.md')
    for n in ['tokens.css','field-tokens.css','motion.css']: add('src/'+n,'foundations/'+n)
    files['README.md']=b'''# BLUI Agentic Starter Pack | private review preview\n\n38 review component contracts, consumer skill, reference examples and CSS foundation snapshots. Not an installable release. Do not upload publicly without review. No component implementation source, internal skill, credentials or host project files are included. Examples reference the original source tree and cannot compile standalone. CSS snapshots use Motion v2.\n\n## Start here\n1. Verify the archive with verify-starter.py.\n2. Read agentic/skills/blui-use/SKILL.md and its references.\n3. Inspect the component contract and guide under agentic/components/<id>/.\n4. Use examples for review only; do not install or claim production readiness.\n5. Resolve the publication blockers in each CRD in the canonical repository.\n\nRegistry discovery is separate from this local inventory. No remote install endpoints are promised. The public discovery preview is at version 0.13.0 in the review registry, not necessarily deployed.\n'''
    files['AGENTS.md']=b'''# BLUI preview instructions\nRead agentic/skills/blui-use/SKILL.md. Treat all contracts and examples as review-only. No component is eligible for installation. Do not fetch private source, install dependencies, or overwrite files on the basis of this pack. Report gaps and ask for an approved release.\n'''
    add('scripts/verify-starter.py','verify-starter.py')
    manifest={'format':'blui-local-starter-preview','version':'0.13.0-preview','publicDistributionApproved':False,'installable':False,'components':[{'id':i,'installable':False,'contract':f'agentic/components/{i}/component.crd.json'} for i in IDS],'files':{k:{'sha256':hashlib.sha256(v).hexdigest(),'size':len(v)} for k,v in sorted(files.items())}}
    files['pack-manifest.json']=(json.dumps(manifest,indent=2,sort_keys=True)+'\n').encode()
    with zipfile.ZipFile(out,'x',compression=zipfile.ZIP_DEFLATED) as z:
        for k,v in sorted(files.items()):
            info=zipfile.ZipInfo(k,(2026,12,30,0,0,0)); info.compress_type=zipfile.ZIP_DEFLATED; z.writestr(info,v)
if __name__=='__main__':
    p=argparse.ArgumentParser(); p.add_argument('--out',type=Path,required=True); build(p.parse_args().out)
