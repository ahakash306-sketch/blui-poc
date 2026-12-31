#!/usr/bin/env python3
import hashlib,json,sys,zipfile
from pathlib import PurePosixPath
with zipfile.ZipFile(sys.argv[1]) as z:
    names=z.namelist()
    if len(names)!=len(set(names)) or any(PurePosixPath(n).is_absolute() or '..' in PurePosixPath(n).parts or '\\' in n for n in names): raise ValueError('Unsafe archive paths')
    m=json.loads(z.read('pack-manifest.json'))
    if m['installable'] or m['publicDistributionApproved']: raise ValueError('Preview gate')
    if set(names)!=set(m['files'])|{'pack-manifest.json'}: raise ValueError('Unexpected files')
    for n,d in m['files'].items():
        b=z.read(n)
        if len(b)!=d['size'] or hashlib.sha256(b).hexdigest()!=d['sha256']: raise ValueError('Integrity mismatch: '+n)
    if len({c['id'] for c in m['components']})!=23: raise ValueError('Catalogue mismatch')
    for c in m['components']:
        d=json.loads(z.read(c['contract']))
        if c['installable'] or d['publication']['eligible'] or d['id']!=c['id']: raise ValueError('Component gate')
    print(f"Verified {len(m['files'])} files and 23 non-installable contracts")
