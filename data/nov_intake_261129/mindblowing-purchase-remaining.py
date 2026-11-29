from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib import request, parse
from lxml import html
import collections,unicodedata,re,json,sys,threading,time
p=Path(__file__).parent
def read(f): return json.loads(f.read_text(encoding='utf-8-sig'))
def save(f,x): f.with_suffix('.tmp').write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');f.with_suffix('.tmp').replace(f)
def norm(s): return ' '.join(re.findall(r'[a-z0-9]+',''.join(x for x in unicodedata.normalize('NFKD',str(s).casefold()) if not unicodedata.combining(x))))
def simple(n):return re.sub(r'^(the |an? )','',n)
def sub(t):return re.split(r':|\s[—–]\s',t)[0].strip()
def authors(s):
 return [q for q in norm(s).split() if len(q)>2 and q not in {'and','the','with','von','van','eds','editor','editors','author','jr','iii','foreword','edited','translated','anonymous'}]
def lead(s):
 first=re.split(r';| and |, | with | & ',s)[0]
 return (authors(first) or authors(s) or [''])[ -1 ]
def workmatch(w,title,byline,market=False):
 base=simple(norm(sub(w['title']))); txt=simple(norm(title))
 if not base or not txt:return False
 b=base.split();t=txt.split();whole=norm(w['title']); raw=norm(byline)
 author=lead(w['author'])
 if not author or not re.search(r'\b'+re.escape(author)+r'\b',raw):return False
 ok=txt==base or txt.startswith(base+' ')
 if not ok and len(b)>=4:ok=(' '+base+' ') in (' '+txt+' ')
 if not ok:return False
 if len(b)==1 and ':' in w['title'] and ('?' in w['title'][:w['title'].find(':')]):
  return len(set(whole.split()[1:])&set(t[1:]))>=2
 return True
def isbn10(v):
 if len(v)==13:
  if not v.startswith('978'):return None
  v=v[3:12]
  z=(11-sum((10-i)*int(a) for i,a in enumerate(v))%11)%11
  return v+('X' if z==10 else str(z))
 if re.fullmatch(r'[0-9]{9}[\dX]',v) and sum((10-i)*(10 if x=='X' else int(x)) for i,x in enumerate(v))%11==0:return v
def ids(s):
 asin=re.findall(r'/(?:dp|product)/([A-Z0-9]{10})(?![A-Z0-9])',s,re.I)
 isbn=[q.replace('-','').upper() for q in re.findall(r'\b(?:97[89][- ]?)?(?:\d[-]?){9}[\dXx]\b',s)]
 return list(dict.fromkeys([a.upper() for a in asin]+[a for v in isbn if (a:=isbn10(v))]))
def binding(s):
 t=norm(s)
 if re.search(r'\b(taschenbuch|broschiert|paperback|softcover|perfect paperback|mass market paperback)\b',t):return 'paperback'
 if re.search(r'\b(gebundenes buch|gebundene ausgabe|hardcover|hardback|gebunden)\b',t):return 'hardcover'
 if re.search(r'\b(kindle|ebook|e book)\b',t):return 'Kindle ebook'
 if re.search(r'\b(audible|horbuch|audio cd|audiobook)\b',t):return 'audiobook'
 if re.search(r'\b(spiralbindung|spiral bound)\b',t):return 'spiral-bound print'
 return ''
def prep():
 additions={x['id'] for x in read(p/'additions.json')['recommended']}; verified={(z['title'],z['author']) for z in read(p/'purchase-links-verified.json')}
 w=[z for z in read(p/'compiled.json')['currentBooks'] if z['id'] in additions and '/s?' in z.get('purchaseUrl','')]
 w=sorted(w,key=lambda x:-x['unroundedTotal']);books={norm(z['title']):z for z in w}
 print('Current generic, earlier-verified',len(w),sum((z['title'],z['author']) in verified for z in w),flush=True)
 cand=collections.defaultdict(dict);searchDocs=collections.defaultdict(list)
 def add(w,v,n):
  if v:
   k=norm(w['title']);cand[k][v]=max(cand[k].get(v,0),n)
 def doc(w,url,h,b):
  if not url:return
  titlematch=simple(norm(sub(w['title']))) in simple(norm(h))
  by=lead(w['author']);am='amazon.com/' in url or 'amazon.de/' in url
  bits=h+' '+b[:280]
  for v in ids(url):add(w,v,80+12*titlematch+int(bool(by and by in norm(bits)))*5+4*am)
  for v in ids(h):add(w,v,67+12*titlematch)
  if titlematch or lead(w['author']) in norm(h):
   for v in ids(b[:9500])[:15]:add(w,v,30+15*titlematch)
  qualified=bool(am and workmatch(w,h,h+' '+b[:200],True))
  if qualified and ids(url):searchDocs[norm(w['title'])].append([url,h,b[:360]])
 for z in w:
  for s in [z.get('reader',''),*z.get('evidence',[]),z['amazon'].get('url') or '']:
   for v in ids(s):add(z,v,108)
 for f in (p/'raw'/'metadata').glob('*.json'):
  d=read(f)
  for title,author in d.get('books',[]):
   z=books.get(norm(title))
   if not z:continue
   for c in d.get('citations',[]):doc(z,c.get('url',''),c.get('title',''),c.get('content',''))
 for f in (p/'raw'/'library').glob('*.json'):
  d=read(f);z=books.get(norm(d['t']));r=d.get('record') or {}
  if not z or not workmatch(z,r.get('title',''),str(r.get('author_name',''))):continue
  for v in r.get('isbn',[])[:140]:
   for q in ids(v):add(z,q,43)
 for f in list(p.glob('*research*.json'))+list(p.glob('*evidence*.json')):
  d=read(f)
  if not isinstance(d,list):continue
  for x in d:
   if not isinstance(x,dict):continue
   z=books.get(norm(x.get('title','')))
   if not z:continue
   for r in x.get('results',[]) or []:
    if isinstance(r,dict):doc(z,r.get('url',''),r.get('headline','') or r.get('title',''),r.get('body',''))
 for f in [p/'accepted-fields.json',p/'metadata-manual-fields.json',p/'direct-reader-ratings.json']:
  for x in read(f):
   z=books.get(norm(x['title']))
   if z:doc(z,x.get('url',''),x.get('heading',''),x.get('sourceText',x.get('excerpt','')))
 results=[]
 for z in w:
  if (z['title'],z['author']) in verified:continue
  k=norm(z['title']);cs=sorted(cand[k],key=lambda q:-cand[k][q])
  results.append({'id':z['id'],'title':z['title'],'author':z['author'],'candidates':cs[:20]})
 save(p/'mindblowing-purchase-work.json',results)
 print('To check, have identifier',len(results),sum(bool(x['candidates']) for x in results))
def one(node,expr):
 x=node.xpath(expr)
 if not x:return ''
 v=x[0]
 return ' '.join((' '.join(v.itertext()) if hasattr(v,'itertext') else v).split())
def page(w,host,v):
 url=f'https://www.amazon.{host}/dp/{v}'
 try:
  r=request.urlopen(request.Request(url,headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36','Accept-Language':'de-DE,de;q=0.9,en;q=0.8' if host=='de' else 'en-US,en;q=0.9'}),timeout=8)
  h=html.fromstring(r.read(4500000))
 except Exception as e:return {},[],str(e)[:66]
 title=one(h,'//*[@id="productTitle"]')
 by=one(h,'//*[@id="bylineInfo"]')
 if not title:return {},[],'no product title'
 if not workmatch(w,title,by,True):return {},[],'different title, author or ambiguous'
 act=one(h,'//*[@id="tmmSwatches"]//*[contains(@class,"swatchElement") and contains(concat(" ",@class," ")," selected ")]')
 byfmt=re.search(r'(?:Format|Formato)\s*:\s*(.*)$',by,re.I)
 fmt=binding(byfmt[1]) if byfmt else ''
 if not fmt:fmt=binding(act)
 links=[]
 for el in h.xpath('//*[@id="tmmSwatches"]//*[contains(@class,"swatchElement")]'):
  b=binding(' '.join(el.itertext()));lnk=el.xpath('.//a/@href')
  for val in ids(' '.join(lnk)):
   if val!=v and b=='paperback':links.append(val)
 detail=' '.join(h.xpath('//*[@id="detailBullets_feature_div"]//li[.//span[contains(text(),"Language") or contains(text(),"Sprache")]]//text()'))
 if not detail:detail=one(h,'//*[@id="rpi-attribute-book_details-language"]')
 formlang=bool(re.search(r'(englisch [aA]usgabe|kroatisch [aA]usgabe|English Edition|Croatian Edition)',by,re.I))
 german=bool(re.search(r'\b(Englisch|English|Kroatisch|Croatian)\b',detail,re.I))
 if not fmt or not (formlang or german):return {},links,'matched work, language or format unconfirmed'
 lang='Croatian' if re.search(r'Kroatisch|Croatian',by+' '+detail,re.I) else 'English'
 availability=one(h,'//*[@id="availability"]')[:130]
 chosen={'title':w['title'],'author':w['author'],'url':url,'format':f'Amazon.{host} {lang} {fmt}','evidenceURL':url,'sourceText':f'{title} | {by} | Selected edition: {fmt} | Language: {lang}'+(f' | Listing status: {availability}' if availability else ''),'retrieved':'2026-11-29'}
 return chosen,links,'verified '+fmt
def search(w,host):
 q=parse.urlencode({'k':sub(w['title'])+' '+w['author'],'i':'stripbooks'})
 url='https://www.amazon.'+host+'/s?'+q
 try:
  r=request.urlopen(request.Request(url,headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}),timeout=7)
  h=html.fromstring(r.read(3000000))
  options=h.xpath('//*[@data-component-type="s-search-result"][@data-asin]')
  hits=[x.get('data-asin') for x in options if x.get('data-asin')]
  return hits[:4],('matching-product candidates: '+str(len(hits)) if hits else 'no product results')
 except Exception as e:return [],str(e)[:66]
def process(w):
 fallback=[];logs=[];urlkey=lambda z:z['url'];positions={};potential=list(w['candidates'])
 for host in ['de','com']:
  queue=list(dict.fromkeys(potential[:6]));checked=set()
  for roundn in range(2):
   if roundn==1:
    additions,msg=search(w,host);logs.append({'market':host,'search':msg});queue=[a for a in additions+potential[6:8] if a not in checked]
   n=0
   while queue and n<(8 if roundn==0 else 3):
    v=queue.pop(0)
    if v in checked:continue
    checked.add(v);n+=1
    chosen,links,msg=page(w,host,v)
    logs.append({'market':host,'id':v,'result':msg})
    if chosen:
     if chosen['format'].endswith('paperback'):return chosen,logs
     fallback.append(chosen)
    if links:queue=list(dict.fromkeys([q for q in links if q not in checked]+queue)); potential=links+potential
   if any('verified paperback' in r.get('result','') for r in logs):break
 def rank(x):
  return (0 if 'hardcover' in x['format'] or 'spiral' in x['format'] else 1 if 'Kindle' in x['format'] else 2,0 if '.de/' in x['url'] else 1)
 return sorted(fallback,key=rank)[0] if fallback else None,logs
def run():
 targets=read(p/'mindblowing-purchase-work.json');vf=p/'purchase-links-verified.json';lf=p/'purchase-links-attempts.json'
 vs=read(vf);lg=read(lf) if lf.exists() else []
 complete={x['id'] for x in lg};targets=[z for z in targets if z['id'] not in complete]
 with ThreadPoolExecutor(max_workers=4) as pool:
  fut={pool.submit(process,z):z for z in targets}
  for n,task in enumerate(as_completed(fut),1):
   z=fut[task];chosen,logs=task.result()
   if chosen:vs.append(chosen);save(vf,vs)
   lg.append({'id':z['id'],'title':z['title'],'author':z['author'],'resolved':bool(chosen),'format':(chosen or {}).get('format'),'attempts':logs})
   save(lf,lg)
   if n%20==0 or n==len(fut):print(n,len(fut),len(vs),'verified incl previous',flush=True)
if __name__=='__main__':
 if sys.argv[1]=='prepare':prep()
 else:run()

