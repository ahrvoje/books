from pathlib import Path
import importlib.util,collections,re,concurrent.futures,threading
p=Path(__file__).parent
sp=importlib.util.spec_from_file_location('purchases',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
ws=m.read(p/'mindblowing-purchase-all-work.json'); hist={(z['title'],z['author']):z for z in m.read(p/'purchase-links-verified.json')}; previous={z['id'] for z in m.read(p/'purchase-links-attempts.json')};fout=p/'mindblowing-purchase-all-direct.json'
last=collections.Counter();suspended=set();lock=threading.Lock()
def get(z,host,v):
 with lock:
  if host in suspended:return {},[],'marketplace returned no accessible product pages on 18 consecutive checks; direct requests paused'
 r,options,msg=m.page(z,host,v)
 with lock:
  if msg=='no product title' or msg.startswith('HTTP Error 503') or msg.startswith('HTTP Error 429') or 'timed out' in msg:last[host]+=1
  else:last[host]=0
  if last[host]>=18:suspended.add(host)
 return r,options,msg
def check(z):
 known=hist.get((z['title'],z['author']))
 if known and 'Amazon.de' in known['format'] and 'paperback' in known['format']:return None,{'note':'Existing German paperback verified independently'}
 if z['id'] in previous:return None,{'note':'Both storefronts checked during the earlier generic-link pass'}
 if not z['candidates']:return None,{'note':'No individual product identifier in catalog or cited listing'}
 logs=[];choices=[]
 for host in ['de','com']:
  if host in suspended:
   logs.append({'market':host,'result':'marketplace returned no accessible product pages on 18 consecutive checks; direct requests paused'});continue
  if host=='com' and known and 'paperback' in known['format']:continue
  seeds=z['candidates'][:1]
  for v in seeds:
   val,new,msg=get(z,host,v)
   logs.append({'market':host,'id':v,'result':msg})
   if val:
    choices.append(val)
    if 'paperback' in val['format']:return val,{'requests':logs}
   if new:
    v=new[0];val,_,msg=get(z,host,v);logs.append({'market':host,'id':v,'result':msg})
    if val:
     choices.append(val)
     if 'paperback' in val['format']:return val,{'requests':logs}
 choices.sort(key=lambda x:('hardcover' not in x['format'],'Amazon.de' not in x['format']))
 return choices[0] if choices else None,{'requests':logs}
out=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
 fut={pool.submit(check,z):z for z in ws}
 for i,t in enumerate(concurrent.futures.as_completed(fut),1):
  z=fut[t];chosen,msg=t.result();out.append({'id':z['id'],'chosen':chosen,**msg})
  if i%50==0 or i==len(ws):m.save(fout,out);print(i,'checked',sum(bool(x['chosen']) for x in out),'edition details; paused:',list(suspended),flush=True)

