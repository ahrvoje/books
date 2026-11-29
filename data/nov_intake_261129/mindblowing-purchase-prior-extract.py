from pathlib import Path
import importlib.util,collections,re,json
from lxml import html
p=Path(__file__).parent;sp=importlib.util.spec_from_file_location('purchases',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
ws=m.read(p/'mindblowing-purchase-previous-work.json');docs={x['id']:{} for x in ws};root=Path.cwd()
def take(u,h,b,file):
 if not u.startswith(('http://','https://')) or not h or len(b)<25:return
 for z in ws:
  if not m.workmatch(z,re.sub(r'^Amazon\.(?:com|de):\s*','',h,flags=re.I),h+' '+b[:700]):continue
  k=(u,h)
  if k not in docs[z['id']] or len(docs[z['id']][k]['content'])<len(b):
   docs[z['id']][k]={'url':u,'title':h,'content':b[:22000],'source_file':str(file)}
def walk(d,file):
 if isinstance(d,dict):
  u=d.get('url','');h=d.get('heading') or d.get('headline') or d.get('title') or d.get('name');b=d.get('content') or d.get('body') or d.get('excerpt') or d.get('sourceText') or d.get('snippet') or d.get('text')
  if all(isinstance(x,str) for x in [u,h,b]):take(u,h,b,file)
  for x in d.values():
   if isinstance(x,(list,dict)):walk(x,file)
 elif isinstance(d,list):
  for x in d:
   if isinstance(x,(list,dict)):walk(x,file)
for row in (p/'mindblowing-purchase-prior-files.txt').read_text('utf-8-sig').splitlines():
 f=Path(row)
 if f.name.startswith(('mindblowing-purchase','purchase-links','prior-purchase','compiled')) or not f.exists() or f.stat().st_size>10000000:continue
 if f.suffix=='.json':
  try:d=m.read(f)
  except Exception:continue
  walk(d,f)
 if f.suffix.lower()=='.html' and 'amazon' in f.name.lower():
  try:
   dom=html.parse(str(f));u=m.one(dom,'//link[@rel="canonical"]/@href');h=m.one(dom,'//*[@id="productTitle"]');by=m.one(dom,'//*[@id="bylineInfo"]')
   if not h or not u:continue
   de=m.one(dom,'//*[@id="detailBullets_feature_div"]');take(u,h+' '+by,h+' '+by+' '+de,f)
  except Exception:pass
dst=p/'mindblowing-purchase-prior-docs';dst.mkdir(exist_ok=True)
for z in ws:
 hits=list(docs[z['id']].values());m.save(dst/(z['id']+'.json'),{'books':[[z['title'],z['author']]],'at':'2026-11-29','citations':hits})
 print(z['title'][:45],len(hits),sum('amazon.com/' in x['url'] or 'amazon.de/' in x['url'] for x in hits))

