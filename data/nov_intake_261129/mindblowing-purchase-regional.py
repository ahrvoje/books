from pathlib import Path
import importlib.util,sys,collections,re,concurrent.futures
p=Path(__file__).parent
sp=importlib.util.spec_from_file_location('purchase',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
read,save,norm,sub,ids=m.read,m.save,m.norm,m.sub,m.ids
def enrich(books):
 buckets=collections.defaultdict(list)
 for z in books:buckets[norm(sub(z['title']))].append(z)
 new=collections.defaultdict(list)
 def book(t,a):
  for z in buckets.get(norm(sub(t)),[]):
   if m.lead(z['author']) in norm(a):return z
 for f in (p/'raw'/'library').glob('*.json'):
  d=read(f);z=book(d['t'],d['a']);r=d.get('record') or {}
  if not z:continue
  for x in [r]+(d.get('alternatives') or []):
   if not isinstance(x,dict) or not m.workmatch(z,x.get('title',''),' '.join(x.get('author_name',[]))):continue
   for v in (x.get('isbn') or [])[:80]:new[z['id']].extend(ids(v))
 for f in (p/'raw'/'metadata').glob('*.json'):
  d=read(f)
  for t,a in d.get('books') or []:
   z=book(t,a)
   if not z:continue
   for r in d.get('citations',[]):
    if m.workmatch(z,r.get('title',''),r.get('title','')+' '+r.get('content','')[:350]):
     new[z['id']].extend(ids(r.get('url',''))+ids(r.get('title',''))+ids(r.get('content','')[:1000]))
 return {k:list(dict.fromkeys(v)) for k,v in new.items()}
def region(arg):
 z,prev,extras=arg
 log=[]
 known=ids(prev['url'])[0] if prev else ''
 cands=list(dict.fromkeys(([known] if known else [])+extras+z['candidates']))
 fbs=[prev] if prev else []
 for host in ['de','com']:
  if host=='com' and prev and 'paperback' in prev['format']:break
  qs=list(cands[:(4 if not prev or 'paperback' not in prev['format'] else 2)])
  if not qs:
   qs,msg=m.search(z,host);log.append({'market':host,'search':msg})
  done=set()
  while qs and len(done)<5:
   v=qs.pop(0)
   if v in done:continue
   done.add(v)
   result,new,msg=m.page(z,host,v)
   log.append({'market':host,'id':v,'result':msg})
   if result:
    if 'paperback' in result['format']:return result,log
    fbs.append(result)
   qs=list(dict.fromkeys(new+qs))
 def rank(x):return (0 if 'paperback' in x['format'] else 1 if 'hardcover' in x['format'] or 'spiral' in x['format'] else 2 if 'Kindle' in x['format'] else 3,0 if '.de/' in x['url'] else 1)
 return min(fbs,key=rank) if fbs else None,log
def run():
 ws=read(p/'mindblowing-purchase-work.json')
 extras=enrich(ws);ix={z['id']:z for z in ws}
 vhist={(z['title'],z['author']):z for z in read(p/'purchase-links-verified.json')}
 lf=p/'purchase-links-attempts.json'
 logs=read(lf)
 queue=[(ix[x['id']],vhist.get((x['title'],x['author'])),extras.get(x['id'],[])) for x in logs if x['id'] in ix and not (x.get('format') or '').startswith('Amazon.de English paperback')]
 out=[]
 with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
  fut={pool.submit(region,item):item[0] for item in queue}
  for n,t in enumerate(concurrent.futures.as_completed(fut),1):
   z=fut[t];chosen,log=t.result()
   out.append({'id':z['id'],'chosen':chosen,'log':log})
   if n%20==0 or n==len(queue):print(n,len(queue),'regional editions reviewed',flush=True);save(p/'mindblowing-purchase-regional.json',out)
if __name__=='__main__': run()

