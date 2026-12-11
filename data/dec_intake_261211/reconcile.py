import json,re,sys,unicodedata
from pathlib import Path
from collections import defaultdict
sys.path.insert(0,'node_modules/books-dec-parser')
from bs4 import BeautifulSoup
D=Path('data/dec_intake_261211');raw=D/'raw'
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def norm(s):return ''.join(c for c in unicodedata.normalize('NFKD',s.casefold()) if c.isalnum())
def base(s):return norm(s.split(':')[0])
def txt(n):return ' '.join(n.stripped_strings)
def save(p,x):p.write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
src=read(D/'sources.json');inv=read(D/'inventory.json');cat=read(D/'compiled.json')
by=defaultdict(list)
for b in cat['currentBooks']+cat['exclusions']:by[base(b['title'])].append(b)
rows=[]
for s in src:
 k=s['short'];fn=next((raw/(k+ext) for ext in ['.rendered.html','.html'] if (raw/(k+ext)).exists()),None)
 blocks=[]; headed={}
 if fn:
  soup=BeautifulSoup(fn.read_bytes(),'html.parser')
  if k=='newyorker':
   for h in soup.select('main h3'):
    card=h.parent.parent
    headed[base(txt(h))]=txt(card)[:3500]
  elif k in ['lithubjuly','lithubpart2']:
   for h in soup.select('.story-body > h3'):
    a=h.select_one('a[href*=bookshop]')
    if a:
     p=h.find_next_sibling('p')
     if p:headed[base(txt(a))]=txt(p)[:3500]
  elif k=='latimes':
   for el in soup.select('[data-map-marker-title]'):
    t=re.split('’ by |’ By ',el['data-map-marker-title'].strip('‘'),maxsplit=1)[0];headed[base(t)]=txt(el)[:3500]
  elif k=='chicago':
   for h in soup.select('main h2'):headed[base(txt(h))]=txt(h.parent)[:1700]
  blocks=[txt(x) for x in soup.select('p, article li,.post-content-area li') if len(txt(x))>35]
 elif (raw/(k+'.json')).exists():
  ar=read(raw/(k+'.json'));blocks=[str(ar.get('post',''))]+[c.get('body') or c.get('content','') for c in ar.get('comments',[]) if isinstance(c,dict)]
 if (raw/(k+'.lines')).exists():blocks += (raw/(k+'.lines')).read_text(encoding='utf-8-sig').splitlines()
 for v in inv[k]:
  key=base(v['title']);a=v.get('author','');bs=by[key]
  author=norm(a.split(', tr.')[0]);candidates=[b for b in bs if not author or norm(b['author']) in author or author in norm(b['author']) or (a.split() and norm(a.split(', tr.')[0].split()[-1]) in norm(b['author']))]
  ids=[b['id'] for b in candidates]; direct=[b['id'] for b in candidates if s['id'] in b['sources']]
  ctx=headed.get(key)
  if not ctx and len(key)>2:
   ctx=' '.join(t[:1200] for t in blocks if key in norm(t))[:2600]
  rows.append(dict(s=s['id'],title=v['title'],author=a,genre=v.get('genre',''),candidates=ids,done=direct,ctx=ctx or ''))
save(raw/'workqueue.json',rows)
if __name__=='__main__':
 print('rows',len(rows),'unmatched',sum(not r['done'] for r in rows),'existing matches',sum(not r['done'] and len(r['candidates'])==1 for r in rows))
