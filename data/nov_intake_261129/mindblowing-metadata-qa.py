import json, re, unicodedata, sys, collections
from pathlib import Path
from urllib.parse import urlparse,unquote
folder=Path(__file__).parent
def load(path): return json.loads(Path(path).read_text(encoding='utf-8-sig'))
def get(name): return load(folder/(name+'.json'))
def norm(s): return ' '.join(re.findall('[a-z0-9]+',unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower()))
def strip(s): return re.sub(r'\s+',' ',s).strip()
def matchkey(x): return (norm(x['title']),norm(x['author']),x['field'])
def out(name,x): (folder/(name+'.json')).write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
existing=get('accepted-fields')
for b in get('audit-wave-three'):
 if not any(matchkey(x)==matchkey(b) and x['url']==b['url'] and x['count']==b['count'] for x in existing): existing.append(b)
mode=sys.argv[1]
if mode in ['pages','amazon','references']:
 for i,x in enumerate(existing):
  if x['field']!=mode: continue
  r=x.get('ranges',[]); h=x['heading'].replace(' | ',' / ')
  print(f"{i} {x['title']} / {x['author']} = {x['count']} {x.get('format','')} [{';'.join(str(v.get('start'))+'-'+str(v.get('end')) for v in r)}] | {h[:105]}")
if mode=='raw':
 for i in map(int,sys.argv[2:]):
  x=existing[i]
  print(i,x['title'],'/',x['author'],x['count'],x['field'],x['url'],x.get('format'),'|',x.get('edition'),x['heading'])
  b=x['sourceText']
  for s in re.finditer(r'(?i)bibliograph|references|index\b|\bpages?\b|\d(?:[,.]?\d)*\s*(?:global ratings|out of 5 stars)|(?:kindle|hardcover|paperback)|(?:isbn|language)',b):
   if len(b)>22000 and s.start()>14000:break
   print(strip(b[max(0,s.start()-30):s.end()+65])[:130])

all_dec=[x for x in get('decisions') if x['status']!='excluded']
for f in folder.glob('*-decisions.json'):
 for x in load(f):
  if x.get('review') and x.get('author') and x.get('status')!='excluded' and not any(q['title']==x['title'] and q['author']==x['author'] for q in all_dec): all_dec.append(x)
def base(s): return re.split(r'[:(]| — | - ',s)[0].strip()
def titlematch(x,z): return norm(base(x['title']))==norm(base(z['title'])) and norm(x['author'])==norm(z['author'])
def numroman(s):
 n=0;prev=0
 for c in s.upper()[::-1]:
  val={'I':1,'V':5,'X':10,'L':50,'C':100,'D':500,'M':1000}[c];n+=val if val>=prev else -val;prev=val
 return n
def publisherurl(url):
 host=urlparse(url).hostname or ''
 return (any(h in host for h in ['librar','catalog','worldcat','libguides','bibliocommons','swanlibraries','archive.org','loc.gov','openlibrary','bnf.fr','stanford.edu','princeton.edu','jhu.edu','books.google','simonandschuster','macmillan','penguin','randomhouse','wwnorton','hachette','bloomsbury','routledge','harpercollins','wiley.com','cambridge.org','oup.com','press.','upress','universitypress','springer','jstor','simonandschust','simonandschuster','swanlibr','overdrive.com']) or host.endswith('.edu'))
refrx=re.compile(r'(?i)(?:notes\s+and\s+(?:sources|references)|bibliographical references|bibliographic references|bibliograph(?:y|ies)|reference(?:s| list)|source notes|endnotes|notes)(?:\s*</?[a-z]+>)*[. :,|\[\]()\-*]*(?:\((?:p(?:ages?|p)?\.?\s*)?|p(?:ages?|p)?\.?\s*|\[|:|\s){1,7}(\d{1,4})[\]\s]*(?:[-–—]\s*)(?:\[\s*)?(\d{1,4})',re.I)
bookidx=collections.defaultdict(list)
for x in all_dec:
 b=norm(base(x['title']))
 if len(b)<3: continue
 words=b.split()
 bookidx[max(words,key=len)].append((b,x))
known={matchkey(x) for x in existing}
matched_citations={}
rawfiles=[]
for f in (folder/'raw'/'metadata').glob('*.json'):
 data=load(f)
 for c in data.get('citations',[]):
  if not c.get('url') or not c.get('content'):continue
  rawfiles.append((c['url'],c.get('title') or '',c['content'],f.name,data.get('at','2026-11-29')[:10]))
for f in [*folder.glob('*research.json'),*folder.glob('*-evidence.json')]:
 data=load(f)
 for item in (data if isinstance(data,list) else data.values()):
  if not isinstance(item,dict):continue
  for c in item.get('results',[]):
   if isinstance(c,dict) and c.get('url'):
    text=' '.join(str(c.get(k,'') or '') for k in ('extra_snippets','snippet','description','content','text','body'))
    if len(text)>30:rawfiles.append((c['url'],c.get('headline') or c.get('title') or '',text,f.name,'2026-11-29'))
for url,heading,content,file,date in rawfiles:
 n=norm(heading); start=norm(content[:450])
 possible={x['title']+'|'+x['author']:(b,x) for k in set((n+' '+start).split()) for b,x in bookidx.get(k,[])}
 for b,x in possible.values():
  if not (' '+b+' ' in ' '+n+' ' or len(b)>9 and ' '+b+' ' in ' '+start+' '):continue
  auth=[w for w in norm(x['author']).split() if len(w)>3 and w not in {'with','various','unknown','editor','editors','author','others','translator'}]
  if not auth or not any(w in norm(heading+' '+content[:3300]).split() for w in auth):continue
  ck=(x['title'],x['author'],url)
  if ck not in matched_citations or len(content)>len(matched_citations[ck][3]):matched_citations[ck]=(x,url,heading,content,file,date)
if mode=='mine':
 hits=[]
 for x,url,heading,t,file,date in matched_citations.values():
  if not publisherurl(url):continue
  spans=list(refrx.finditer(t));rs=[]
  for m in spans:
   a,b=map(int,m.groups())
   if b<a and len(str(b))<len(str(a)):b=int(str(a)[:-len(str(b))]+str(b))
   if b<a or b>1800 or a<5:continue
   if (a,b) not in rs:rs.append((a,b))
  if not rs:continue
  key=(norm(x['title']),norm(x['author']),'references');now=next((v for v in existing if matchkey(v)==key),None)
  if now and set((v['start'],v['end']) for v in now['ranges'])==set(rs):continue
  if any(q[0]==x['title'] and q[1]==rs for q in hits):continue
  hits.append((x['title'],rs,url))
  print('R',len(hits)-1,x['title'],x['author'],'prior',now and now['count'],rs,heading[:80],url[:120])
 out('mindblowing-meta-hit-refs-final',hits)

def facts(t):
 lines=[strip(l) for l in t.splitlines() if l.strip()]
 key=re.compile(r'(?i)bibliograph|pages? \d+[-–]\d+|physical (?:description|format)|\b(?:\d+|[ivxlmd]+, \d+)\s+(?:pages|p[.:; ])|isbn[ :]?\s*\d|\b(?:notes|bibliography|index)\b(?:\s*(?:pp|p)\.|\s{1,5}\d{1,4}\b)|number of pages')
 return list(dict.fromkeys(re.sub(' +',' ',l)[:360] for l in lines if key.search(l)))
if mode=='refhits':
 hits=get('mindblowing-meta-hit-refs')
 for i in map(int,sys.argv[2:]):
  title,rs,url=hits[i];x,u,h,t,f,dt=next(v for v in matched_citations.values() if v[0]['title']==title and v[1]==url)
  print(i,h,'|',f)
  for z in facts(t)[:7]: print(' ',z[:240])
if mode=='bad':
 for i,x in enumerate(existing):
  if x['field']=='amazon':
   counts=[int(m[1].replace(',','')) for m in re.finditer(r'(?i)([\d,]+)\s+global ratings',x['sourceText'])]
   if not counts or any(c!=x['count'] for c in counts):print(i,x['title'],x['count'],counts)
  if x['field']=='pages':
   f=x.get('format','')
   s=strip(x['sourceText'])
   if not re.search(r'\b'+str(x['count'])+r'\b',s) or not publisherurl(x['url']):print(i,x['title'],x['count'],x['url'],str(x['count']) in s)
  if x['field']=='references':
   r=x['ranges']; txt=norm(x['sourceText']).split()
   if any(str(v['start']) not in txt or str(v['end']) not in txt for v in r): print(i,x['title'],r)

def overlap_auth(a,b):
 A={v for v in norm(a).split() if len(v)>2};B={v for v in norm(b).split() if len(v)>2};return bool(A&B-{'the','and','with','ed','various'})
def priorfield(x,f):
 return next((v for v in existing if v['field']==f and norm(base(v['title']))==norm(base(x['title'])) and overlap_auth(x['author'],v['author'])),None)
def getlibpages(t):
 if re.search(r'1 online resource|computer resource|electronic resource',t[:3800],re.I):return []
 m=list(re.finditer(r'(?i)\b(?:[ivxlcdm]{1,9},\s*)?(\d{2,4})\s*(?:pages?\b|p\.)(?:\s*[,;:\]]|\s+\(large print|\s+\d+\s*cm|\s*b\s*\||\s*\()?[^\n]{0,94}',t))
 valid={}
 for a in m:
  n=int(a[1]);frag=a[0];bef=t[max(0,a.start()-80):a.start()]
  if re.search(r'\b(?:references|bibliography|Includes|Preceded by)\s*\(?\s*$',bef,re.I):continue
  if not (re.search(r'(?:\bcm\b|illustration|\bplates\b|large print|\bpages?\s*[;:]|\bp\.\s*[:;]|\bports\.\b)',frag,re.I) or re.search(r'(?i)Extent\s*$|^|300 a \|',bef) and re.match(r'^\s*(?:\(a\)|300 |Description|Extent)\s*$',bef,re.I)):continue
  if n<20:continue
  valid[n]=frag
 for a in re.finditer(r'(?i)Pagination\s+[^\n]{0,90}?\bNumber of pages\s+(\d{2,4})',strip(t)):
  valid[int(a[1])]=a[0]
 return [(n,s) for n,s in valid.items()]
def pagecandidates():
 candidates=collections.defaultdict(list)
 for x,u,h,t,f,date in matched_citations.values():
  if not publisherurl(u):continue
  b=norm(base(x['title'])); nh=norm(h)
  if b not in nh and b not in norm(t[:230]):continue
  if b in norm(' '.join(re.findall(r'(?i)by the author of (.*?)(?:[.!\n]|$)',h))):continue
  if priorfield(x,'pages') and x['title'] not in ('Flushed: How the Humble Plumber Saved Civilization','Adrift','The Steps'):continue
  pg=getlibpages(t)
  if len(pg)==1:
   n,z=pg[0];candidates[(x['title'], x['author'])].append((n,z,u,h,f,date))
  else:
   if re.search(r'^https?://(?:www\.)?(?:penguinrandomhouse\.com|penguin\.co\.uk|wwnorton\.com|www\.cambridge\.org|press\.princeton\.edu|hup\.harvard\.edu|us\.macmillan\.com|simonandschuster\.com|www\.hachettebookgroup\.com|cup\.columbia\.edu|openlibrary\.org/books/|books\.google\.com)',u):
    v=re.findall(r'(?i)(\d{2,4})\s+pages\b|(?:Number of Pages|Pages|Page count)\s*[:|]\s*(\d{2,4})',t)
    ns={int(a or b) for a,b in v};ns={n for n in ns if n>=20}
    if len(ns)==1 and not re.search(r'(?i)ebook only|1 online resource',t[:3000]):
     n=ns.pop();m=re.search(r'(?i)\b'+str(n)+r'\s+pages\b|(?:Number of Pages|Pages|Page count)\s*[:|]\s*'+str(n),t);candidates[(x['title'], x['author'])].append((n,strip(t[max(0,m.start()-60):m.end()+55]) if m else '',u,h,f,date))
 return candidates
if mode=='pagehits':
 candidates=pagecandidates();pglist=[]
 for (t,a),items in sorted(candidates.items()):
  xr=next(q for q in all_dec if q['title']==t and q['author']==a);r=priorfield(xr,'references')
  items.sort(key=lambda k:(not(r and r['url']==k[2]),'openlibrary.org' not in k[2] and 'archive.org' not in k[2],'www.penguinrandomhouse' not in k[2]))
  n,s,u,h,f,dt=items[0]
  pglist.append((t,a,items));print(len(pglist)-1,t[:53],'|',n,'|',s[:70].replace('|','/'),'|',h[:50],'|',len(items))
 out('mindblowing-meta-hit-pages',pglist)

def gethitrow(title,url):
 return next(v for v in matched_citations.values() if v[0]['title']==title and v[1]==url)
def document(x,k,val,v,fmt,ed=None,ranges=None,note=None):
 _,u,h,t,f,date=v
 return dict(title=x['title'],author=x['author'],field=k,count=val,edition=ed or u,format=fmt,ranges=ranges or [],url=u,heading=h,sourceText=t,retrieved=date,file=f,**({'note':note} if note else {}))
def libraryformat(t,u,h):
 if re.search(r'(?i)large print (?:ed|\w{0,20} volume)|\(large print\)|large-print (?:ed|volume)',t):return 'large-print edition'
 if re.search(r'(?i)1 online resource|electronic resource',t[:4500]):return 'electronic edition'
 if 'muse.jhu.' in u or 'jstor.org/stable/' in u or 'cambridge.org/core/books/' in u:return 'paginated electronic edition'
 return 'print volume (library record; binding unspecified)'
def publisherfmt(t,h,q):
 if 'openlibrary.org/books/' in q or 'archive.org/details/' in q or 'catalog' in q or 'primo.' in q or 'library' in q or 'swanlib' in q or 'hathitrust' in q or 'folgers' in q:return libraryformat(t,q,h)
 if ' # Paperback' in t or 'PaperBack' in t and 'Hardback' not in t or 'Paperback' in h or 'paperback' in q:return 'paperback'
 if 'Hardcover' in h or 'hardcover' in q or 'Hardback' in h or 'hardback' in q:return 'hardcover'
 m=re.search(r'(?i)(Hardcover|Hardback|Paperback)\s+\$[\d.,]+\s+(?:Published|Available|On sale).{0,67}?[|·]\s*\d+ Pages',strip(t))
 if m:return m[1].lower()
 if 'books.google.' in q:return 'print volume (bibliographic edition record)'
 return 'print edition (publisher record; binding unspecified)'
if mode=='deliver':
 fields=[];rejects=[]
 def rej(i,reason,replacement=None):
  x=existing[i];rejects.append({**{k:x.get(k) for k in ['title','author','field','count','url']},'reason':reason,**({'correction':replacement} if replacement else {})})
 rej(209,'The publisher identifies Los escalones, a Spanish translation. This page count is unsuitable for the English or Croatian book-edition record. Do not use the translated edition as an unlabeled English denominator.')
 rej(239,'The cited WHOI merchandise shop is selling a paperback. It is neither that edition’s publisher nor a library catalog record; the displayed 234 pages does not meet the specified source rule.')
 rej(250,'This is a New Zealand bookseller rather than the edition publisher or a library. The original publisher lists the same paperback ISBN with 256 pages, superseding its 254-page retail listing.',{'field':'pages','count':256,'edition':'9780743474092','url':'https://www.simonandschuster.com/books/Flushed/W-Hodding-Carter/9780743474092'})
 out('metadata-manual-rejects',rejects)
 refhits=get('mindblowing-meta-hit-refs')
 for i in [2,3,5,8,10,12,18,19,21,22,23,25,27,28,29,31,37,38,39,42,43]:
  title,rs,url=refhits[i];v=gethitrow(title,url);x,_,h,t,f,date=v
  if priorfield(x,'references'):continue
  ranges=[{'start':a,'end':b,'label':'Bibliographical references'} for a,b in rs]
  if i==23:ranges[0]['label']='Notes';ranges[1]['label']='Bibliography'
  if i in [6,12,31,37]:ranges[0]['label']='Bibliography'
  fields.append(document(x,'references',sum(b-a+1 for a,b in rs),v,libraryformat(t,url,h),ranges=ranges))
 pglist=get('mindblowing-meta-hit-pages')
 skip={9,13,28,33,34,45,48,51,53,57,58,68,83,124,130,132,134,135,136,137,152}
 for i,(title,author,cands) in enumerate(pglist):
  if i in skip:continue
  n,frag,url,h,f,dt=cands[0];v=gethitrow(title,url);x,_,h,t,_,_=v
  if priorfield(x,'pages') and i!=42:continue
  if str(n) not in t:continue
  if 'ebook' in h.lower() or 'kindle' in h.lower():continue
  fmt=publisherfmt(t,h,url)
  if 'electronic' in fmt:continue
  if 'online resource' in t[:3500].lower() and 'print ed' not in t[:3500].lower():continue
  if re.search(r'(?i)\b(?:eBook|kindle)\s*\$[\d.]+\s+Published on',strip(t)) and not re.search(r'(?i)\b(?:paperback|hardcover|hardback)\s*\$[\d.]+\s+(?:Published on|Available on)',strip(t)) and 'penguinrandomhouse.com' in url:continue
  # The same catalogue identifier makes physically counted library pairs comparable.
  r=next((o for o in (existing+fields) if o['field']=='references' and norm(base(o['title']))==norm(base(title)) and o['url']==url),None)
  ed=r.get('edition') if r else ('9780743474092' if i==42 else url)
  nt='Library page count is the numbered main sequence. The cited physical description preserves separate preliminaries and plates.' if re.search(r'\b[ivxlm]+, \d+ (?:pages|p\.)|pages of plates',frag,re.I) else ''
  fields.append(document(x,'pages',n,v,fmt,ed,note=nt))
 out('metadata-manual-fields',fields)
 print('review',len(fields),collections.Counter(x['field'] for x in fields))

if mode=='amazonhits':
 options=collections.defaultdict(list)
 for x,u,h,t,f,d in matched_citations.values():
  if not re.match(r'https?://(?:www\.)?amazon\.com/',u) or not re.search(r'/(?:dp|product)/[A-Z0-9]{10}\b',u):continue
  if norm(base(x['title'])) not in norm(h):continue
  if priorfield(x,'amazon') and not x['title'].startswith('Annals of the Former World'):continue
  ns={int(m[1].replace(',','')) for m in re.finditer(r'(?i)(\d[\d,]*)\s+global ratings\b',t)}
  if len(ns)!=1:continue
  if norm(x['author']).split()[-1] not in norm(h+' '+t[:700]).split():continue
  n=next(iter(ns));options[(x['title'],x['author'])].append((n,u,h,f,d))
 arr=[]
 for (title,auth),alts in sorted(options.items()):
  alts.sort(key=lambda a:('kindle' in a[2].lower() or 'audible' in a[2].lower(), ' by aa ' in a[2].lower()))
  arr.append([title,auth,alts]);n,u,h,f,d=alts[0];print(len(arr)-1,title[:57],auth[:26],n,h[:65],len(alts))
 out('mindblowing-meta-hit-amazon',arr)

if mode=='more':
 fields=get('metadata-manual-fields');rejects=get('metadata-manual-rejects'); arr=get('mindblowing-meta-hit-amazon')
 hist=load(folder.parents[1]/'data/v3_review_261103/compiled.json')
 old={v['id']:v for v in hist['currentBooks']}
 n0=len(fields);skips=[]
 for i,(title,author,opts) in enumerate(arr):
  if i in {15,37,38,39,69,88,100,132,152,164}:continue
  if i==17:pick=1
  elif i==22:pick=4
  elif i==76:pick=1
  else:pick=0
  count,u,head,f,dt=opts[pick]
  x,vurl,h,t,file,date=gethitrow(title,u); b=norm(base(title))
  oldrow=old.get(x.get('id'),{})
  if (oldrow.get('amazon') or {}).get('count') is not None:continue
  if i!=17 and priorfield(x,'amazon'):continue
  s0=strip(t[:1300]); ns={int(m[1].replace(',','')) for m in re.finditer(r'(?i)(\d[\d,]*)\s+global ratings\b',t)}
  if ns!={count}:continue
  if re.search(r'(?i)\b(?:Audible Audio Edition|Audio[ _-]?CD|MP3 CD|Preloaded Digital Audio Player|DVD|Blu.ray|German Edition|French Edition|Spanish Edition|Chinese Edition|Italian Edition|Polish Edition|summary and analysis|study (?:aid|guide)|graphic novel|graphic history|young readers edition|workbook for)\b',h+' '+s0) or re.search(r'(?i)Language\s*(?:[:|–-]|\*|\.|\s){0,15}(?:German|French|Spanish|Italian|Chinese|Japanese|Korean|Polish|Portuguese|Russian|Dutch)\b',t):continue
  if 'global ratings' not in t.lower():continue
  if i==22 and re.search(r'Brave New World and Brave New World Revisited',h,re.I):continue
  k=(norm(title),norm(author),'amazon');asin=re.search(r'/(?:dp|product)/([A-Z0-9]{10})\b',u)[1]
  if any((norm(v['title']),norm(v['author']),v['field'])==k for v in fields):continue
  if any(v['field']=='amazon' and v['url']==u for v in fields):continue
  fmt='Kindle edition' if 'kindle' in h.lower() else 'Amazon product (format unspecified)'
  typed=re.search(r'(?i)Format:\s*(Paperback|Hardcover|Hardback|Kindle|Mass Market Paperback)|\b(Paperback|Hardcover|Hardback|Mass Market Paperback)\s*[–—-]\s*\w+\s+\d+',s0)
  if typed:fmt=(typed[1] or typed[2]).lower()
  fields.append(document(x,'amazon',count,(x,u,h,t,f,date),fmt,asin))
  if i==17:
   bad=next(o for o in existing if o['title']=='Annals of the Former World' and o['field']=='amazon')
   rejects.append({k:bad.get(k) for k in ['title','author','field','count','url']}|{'reason':'The cataloged Amazon listing gives aa as author and January 1994 for the purported hardcover compilation. The separately cached original FSG hardcover product unambiguously identifies McPhee and the same 863 global ratings. Replace the underlying product record.','correction':{'count':count,'edition':asin,'url':u}})
 # Two explicit publisher print lengths were preceded by publication years or prices.
 pages=get('mindblowing-meta-hit-pages')
 for idx,opt,cnum,fmt in [(53,1,256,'paperback'),(137,0,352,'print edition'),(152,1,336,'paperback')]:
  title,au,opts=pages[idx];_,_,u,h,f,date=opts[opt];v=gethitrow(title,u);x,_,h,t,_,_=v
  if priorfield(x,'pages'):continue
  if idx==53 and not re.search(r'(?i)Pages:\s*256',t):continue
  if idx==137 and not re.search(r'(?i)Pages:\s*352',t):continue
  if idx==152 and 'white too long' not in h.lower():continue
  fields.append(document(x,'pages',cnum,v,fmt,urlparse(u).path.split('/')[-1] if re.fullmatch(r'97[89]\d{10}',urlparse(u).path.split('/')[-1]) else u))
 # Explicit main numbered print extent from the same catalog as the existing reference range.
 for ix,cnt in [(230,251)]:
  selected=existing[ix]
  if selected['field']!='references' or not re.search(r'xviii, 251 p\.',selected['sourceText']):continue
  x=next(a for a in all_dec if norm(base(a['title']))==norm(base(selected['title'])))
  if priorfield(x,'pages'):continue
  f=selected.copy();f.update(field='pages',count=cnt,ranges=[],format='print volume (library record; binding unspecified)',note="The library gives xviii, 251 pages; 251 is the explicitly numbered main sequence.")
  if not any(z['field']=='pages' and norm(base(z['title']))==norm(base(selected['title'])) for z in fields):fields.append(f)
 out('metadata-manual-fields',fields);out('metadata-manual-rejects',rejects)
 print('Appended',len(fields)-n0,collections.Counter(x['field'] for x in fields[n0:]),'total',len(fields));print('rejects',len(rejects))
if mode=='late-inspect':
 hits=get('mindblowing-meta-hit-refs-final')
 for ii in map(int,sys.argv[2:]):
  title,r,u=hits[ii];x,_,h,t,f,dt=gethitrow(title,u); print(ii,x['author'],h[:92], getlibpages(t)[:1]); pos=t.find(str(r[0][0]));print(strip(t[max(0,pos-30):pos+60]))
 for x,u,h,t,f,date in matched_citations.values():
  if norm(base(x['title'])) not in ['adrift','the steps']:continue
  if 'amazon.com' in u or not publisherurl(u):continue
  if norm(base(x['title'])) not in norm(h):continue
  print(x['title'],h[:55],u[:75], (facts(t) or [''])[:1])

if mode=='late':
 fields=get('metadata-manual-fields');rej=get('metadata-manual-rejects')
 refs=get('mindblowing-meta-hit-refs-final');n0=len(fields)
 def has(x,k):return any(z['field']==k and norm(base(z['title']))==norm(base(x['title'])) and overlap_auth(z['author'],x['author']) for z in existing+fields)
 for i in [0,9,11,13,16,17,18,20,21,22,28,30,35,38,39,41,52,54,56,58,59,63,67,68,69,70,72]:
  title,rs,u=refs[i];v=gethitrow(title,u);x,_,h,t,f,date=v
  if has(x,'references'):continue
  fmt=libraryformat(t,u,h); ed=u
  # A library location URL can identify the same manifestation for both fields.
  fields.append(document(x,'references',sum(b-a+1 for a,b in rs),v,fmt,ed,[{'start':a,'end':b,'label':'Bibliographical references'} for a,b in rs]))
  nums=getlibpages(t)
  if len(nums)==1 and 'electronic' not in fmt and not has(x,'pages'):
   n,frag=nums[0]; fields.append(document(x,'pages',n,v,fmt,ed,note='Library main numbered extent; preliminaries and plates, if present, are described separately in the source.'))
 # Confirm replacement candidates for the two remaining rejected editions.
 for k,u,fmt,n,identifier in [('The Steps','https://books.google.com/books/about/The_Steps.html?id=rzwg0QEACAAJ','English print edition; binding unspecified',320,'9781399629461'),('Adrift: Seventy-Six Days Lost at Sea','https://archive.org/details/adriftseventysix00call_1','English print edition; binding unspecified',237,'https://archive.org/details/adriftseventysix00call_1')]:
  v=gethitrow(k,u);x,_,h,t,f,d=v
  if str(n) not in t:raise ValueError(k)
  fields.append(document(x,'pages',n,v,fmt,identifier,note='The cataloged edition and the rejected retail/translation record are identified separately.'))
  for r in rej:
   if r['field']=='pages' and norm(base(r['title']))==norm(base(k)):r['correction']={'count':n,'edition':identifier,'url':u}
 for x in get('disaster-direct-fields'):
  if not has(x,x['field']): fields.append(x)
 out('metadata-manual-fields',fields);out('metadata-manual-rejects',rej)
 print(n0,len(fields),collections.Counter(q['field'] for q in fields[n0:]))

