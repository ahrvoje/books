from pathlib import Path
import importlib.util,json,time
p=Path(__file__).parent
def load(n):
 s=importlib.util.spec_from_file_location(n,p/(n+'.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
m=load('mindblowing-purchase-remaining');r=load('mindblowing-purchase-regional')
def reliable(f,x):
 tmp=f.with_suffix('.tmp')
 tmp.write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 for i in range(50):
  try:tmp.replace(f);return
  except PermissionError:time.sleep(.15)
 f.write_text(tmp.read_text('utf-8'),encoding='utf-8')
vf=p/'purchase-links-verified.json';lf=p/'purchase-links-attempts.json'
if lf.with_suffix('.tmp').exists():
 more=m.read(lf.with_suffix('.tmp'));old=m.read(lf)
 if len(more)>len(old):reliable(lf,more)
ws=p/'mindblowing-purchase-work.json';w=m.read(ws);extras=r.enrich(w)
for z in w:z['candidates']=list(dict.fromkeys(z['candidates'][:5]+extras.get(z['id'],[])+z['candidates'][5:]))[:30]
reliable(ws,w)
def saved(f,x):
 if f==vf:x=list({(z['title'],z['author']):z for z in x}.values())
 reliable(f,x)
m.save=saved
m.run()

