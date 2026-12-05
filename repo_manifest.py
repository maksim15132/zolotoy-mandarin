from pathlib import Path
import hashlib,json
root=Path.cwd()
files=[]
for base in [root/'images',root/'video']:
    if base.exists(): files += [p for p in base.rglob('*') if p.is_file()]
for name in ['index.html','Button.css','faq-accordion.js']:
    p=root/name
    if p.is_file(): files.append(p)
out=[]
for p in sorted(set(files)):
    rel=p.relative_to(root).as_posix(); b=p.read_bytes()
    sha=hashlib.sha1(b'blob '+str(len(b)).encode()+bytes([0])+b).hexdigest()
    out.append({'path':rel,'sha':sha,'size':len(b)})
print(json.dumps(out,ensure_ascii=False,separators=(',',':')))
