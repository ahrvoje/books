from pathlib import Path
import importlib.util,re,collections
p=Path(__file__).parent
sp=importlib.util.spec_from_file_location('pu',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
w=m.read(p/'mindblowing-purchase-all-work.json');ind=collections.defaultdict(list)
for z in w:ind[m.norm(m.sub(z['title']))].append(z)
qualified=[];lookup={}
for f in (p/'raw'/'metadata').glob('*.json'):
 d=m.read(f)
 for t,a in d.get('books',[]):
  for z in ind.get(m.norm(m.sub(t)),[]):
   if m.lead(z['author']) not in m.norm(a):continue
   for r in d.get('citations',[]):
    url=r.get('url','');title=r.get('title','');body=r.get('content','')
    link=re.search(r'https?://(?:www\.)?amazon\.(de|com)/(?:[^\s?#]+/)?(?:dp|gp/product)/([a-zA-Z0-9]{10})',url,re.I)
    if not link:continue
    h=link[1].lower();v=link[2].upper()
    clean=re.sub(r'^Amazon\.(?:com|de)\s*:\s*','',title,flags=re.I)
    s=' '.join(body.split())
    if not m.workmatch(z,clean,title+' '+s[:500]):continue
    matches=list(re.finditer(r'\bby\s+([^|]{2,160}?)\s*\((?:Author|Editor|Foreword|Introduction)\)(?:.{0,120}?\((?:Author|Editor|Translator|Foreword|Illustrator)\))?\s+Format:\s*(Paperback|Hardcover|Kindle Edition|Mass Market Paperback|Spiral-bound|Audible Audiobook)\b',s,re.I))
    matches+=list(re.finditer(r'\b(Paperback|Hardcover|Kindle Edition|Mass Market Paperback|Spiral-bound)\s*[–—-]\s*(?:[a-z.]+\s+\d{1,2},\s+\d{4}|\d{4})\s+by\s+([^|]{2,120}?)\s*\((?:Author|Editor)\)',s,re.I))
    for g in matches:
     if m.lead(z['author']) not in m.norm(g[0]):continue
     start=g.start();snippet=s[max(0,start-max(85,len(z['title'])+40)):g.end()]
     if m.simple(m.norm(m.sub(z['title']))) not in m.norm(snippet):continue
     fmt=m.binding(g[0]);language=re.search(r'\bLanguage\s*[:·|–-]?\s*(English|Croatian)\b',s,re.I)
     if not fmt or not language or re.search(r'\b(Spanish|German|French|Italian|Japanese|Russian|Portuguese|Chinese|Polish|Turkish) Edition\b',snippet+' '+title,re.I):continue
     ln=language[1].capitalize();direct='https://www.amazon.'+h+'/dp/'+v;k=(z['id'],direct)
     item={'title':z['title'],'author':z['author'],'url':direct,'format':f'Amazon.{h} {ln} {fmt}','evidenceURL':url,'sourceText':snippet+' | '+language[0]+' | Public listing in saved search body','retrieved':(d.get('at') or '2026-11-29')[:10],'file':'raw/metadata/'+f.name}
     lookup[k]=item
     break
m.save(p/'mindblowing-purchase-cached-all.json',list(lookup.values()))
print('Cached verified listings',len(lookup),'unique books',len(set(k[0] for k in lookup)))

