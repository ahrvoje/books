from pathlib import Path
import importlib.util,collections,re,sys,json,time
from urllib import request,parse
p=Path(__file__).parent;sp=importlib.util.spec_from_file_location('purchases',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
ws=m.read(p/'mindblowing-purchase-previous-work.json')
buckets=collections.defaultdict(list)
for z in ws:buckets[m.norm(m.sub(z['title']))].append(z)
langpat=re.compile(r'\b(?:language|sprache)\s*[:·|\s–-]+\s*(English|Englisch|Croatian|Kroatisch)\b',re.I)
def prep():
 cache=p/'mindblowing-purchase-prior-index.json'; prods={};editions={}
 for f in (p/'mindblowing-purchase-prior-docs').glob('*.json'):
  d=m.read(f)
  for t,a in d.get('books',[]):
   for z in buckets.get(m.norm(m.sub(t)),[]):
    if m.lead(z['author']) not in m.norm(a):continue
    for r in d.get('citations',[]):
     u=r.get('url','');h=re.sub(r'^Amazon\.(de|com):\s*','',r.get('title',''),flags=re.I);s=' '.join(r.get('content','').split());h= re.sub(r'\s*\|\s*Amazon\..*$','',h,flags=re.I)
     if not m.workmatch(z,h,h+' '+s[:400]):continue
     if re.search(r'collection set|boxed set|bundle|brave new world and brave new world revisited|study guide|summary of|german edition|spanish edition|french edition|italian edition',h,re.I):continue
     link=re.search(r'https?://(?:www\.)?amazon\.(com|de)/(?:[^\s?#]+/)?(?:dp|gp/product)/([a-zA-Z0-9]{10})',u,re.I)
     if link:
      asin=link[2].upper(); mk=link[1].lower()
      if not re.fullmatch(r'[0-9]{9}[0-9X]',asin):continue
      fm=re.search(r'(?:\((?:Author|Editor)\)\s*(?:,.*?\((?:Author|Editor|Translator|Illustrator)\)\s*)*Format:\s*(Paperback|Mass Market Paperback|Hardcover|Kindle Edition|Spiral-bound)|\b(Paperback|Hardcover|Spiral-bound|Mass Market Paperback)\s*[–—-]\s*(?:[^.]{0,22},\s*)?(?:[a-z]{3,12}\s+\d{1,2},\s+\d{4}|\d{4})\s+by\s+.{0,100}?\((?:Author|Editor)\))',s[:8000],re.I)
      fmt=m.binding(fm[0]) if fm else ''
      if fm:
       s0=s[max(0,fm.start()-max(200,len(z['title'])+60)):fm.end()+75]
       if m.simple(m.norm(m.sub(z['title']))) not in m.norm(s0) or m.lead(z['author']) not in m.norm(s0):fmt=''
      else:s0=s[:200]
      la=langpat.search(s[:5000]);lang=la[1] if la else ''
      k=(z['id'],mk,asin)
      val={'id':z['id'],'title':z['title'],'author':z['author'],'market':mk,'asin':asin,'url':u,'heading':h,'body':s0,'fmt':fmt,'lang':lang,'file':r.get('source_file',str(f))}
      if k not in prods or bool(fmt)*2+bool(lang)>bool(prods[k]['fmt'])*2+bool(prods[k]['lang']):prods[k]=val
     else:
      aset=m.ids(u+' '+h);lang=langpat.search(s[:5200])
      if len(aset)!=1 or not lang:continue
      fm=['paperback' for _ in [0] if re.search(r'\b(paperback|softcover|softback)\b',h+' '+s[:2300],re.I)]+['hardcover' for _ in [0] if re.search(r'\b(hardcover|hardback)\b',h+' '+s[:2300],re.I)]
      if len(fm)!=1:continue
      fmt=fm[0]
      excerpt=re.search(r'\b(paperback|softcover|softback|hardcover|hardback)\b',h+' '+s[:2300],re.I)[0]
      editions[(z['id'],aset[0])]={'id':z['id'],'isbn':aset[0],'url':u,'heading':h,'lang':lang[1],'fmt':fmt,'excerpt':h+' | '+lang[0]+' | '+excerpt,'file':r.get('source_file',str(f))}
 m.save(cache,{'products':list(prods.values()),'editions':list(editions.values())})
 print('Amazon product IDs, independent ISBN records',len(prods),len(editions),len(set(k[0] for k in prods)),flush=True)
def look():
 idx=m.read(p/'mindblowing-purchase-prior-index.json');olpath=p/'mindblowing-purchase-prior-openlibrary.json'
 known=m.read(olpath) if olpath.exists() else {}
 potential=list(dict.fromkeys(x['asin'] for x in idx['products'] if x['asin'] not in known));empty=0
 for pos in range(0,len(potential),25):
  batch=potential[pos:pos+25];url='https://openlibrary.org/api/books?'+parse.urlencode({'bibkeys':','.join('ISBN:'+s for s in batch),'format':'json','jscmd':'details'})
  try:
   r=request.urlopen(request.Request(url,headers={'User-Agent':'BibliographicEditionCheck/1.0'}),timeout=18)
   d=json.load(r);empty=empty+1 if not d else 0
   for v in batch:
    body=d.get('ISBN:'+v,{})
    data=body.get('details',{})
    if body:
     known[v]={'title':data.get('title',''),'subtitle':data.get('subtitle',''),'languages':[q.get('key') for q in data.get('languages',[])],'fmt':data.get('physical_format',''),'url':body.get('info_url',''),'isbns':(data.get('isbn_10') or [])+(data.get('isbn_13') or []),'authors':data.get('authors',[]),'ia':data.get('ocaid','')}
    else:known[v]=None
   m.save(olpath,known)
   if empty>=4:print('Stopped after four empty public-library batches');break
   if pos%100==0:print(len(known),sum(bool(x) for x in known.values()),'Open Library edition records',flush=True)
   time.sleep(1)
  except Exception as exc:print('Open Library access:',str(exc)[:120]);break
def join():
 idx=m.read(p/'mindblowing-purchase-prior-index.json')
 op=p/'mindblowing-purchase-prior-openlibrary.json';ol=m.read(op) if op.exists() else {}
 ed={(q['id'],q['isbn']):q for q in idx['editions']};w={x['id']:x for x in ws};out=[]
 for q in idx['products']:
  asin=q['asin'];x=ed.get((q['id'],asin));o=ol.get(asin) or {};fmt=q['fmt'];lang=q['lang'];ev=''
  if (not fmt or not lang) and x:
   if fmt and fmt!=x['fmt']:continue
   fmt=fmt or x['fmt'];lang=lang or x['lang'];ev=x['url']+' '+x['excerpt']
  if (not fmt or not lang) and o:
   if not m.workmatch(w[q['id']],str(o['title'])+' '+str(o['subtitle']),q['author']):continue
   if not o.get('isbns') or asin not in m.ids(' '.join(o['isbns'])):continue
   if len(o['languages'])==1 and o['languages'][0] in ['/languages/eng','/languages/hrv']:lang=lang or ('English' if o['languages'][0].endswith('eng') else 'Croatian')
   if not fmt:fmt=m.binding(o['fmt'])
   ev=o['url']+' | '+o['title']+' | ISBN '+asin+' | '+str(o['languages'])+' | '+o['fmt']
  if not lang or not fmt:continue
  if fmt=='Kindle ebook' and re.fullmatch(r'\d{9}[0-9X]',asin):continue
  direct='https://www.amazon.'+q['market']+'/dp/'+asin
  out.append({'title':q['title'],'author':q['author'],'url':direct,'format':'Amazon.'+q['market']+' '+('Croatian' if lang.lower() in ['croatian','kroatisch'] else 'English')+' '+fmt,'evidenceURL':q['url'],'sourceText':q['heading']+' | '+q['body']+' | Language '+lang+(' | Supporting edition record: '+ev if ev else ''),'retrieved':'2026-11-29','file':q['file']})
 m.save(p/'mindblowing-purchase-prior-joined.json',out);print('Matched',len(out),len(set(q['title'] for q in out)),'works')
if __name__=='__main__':{'prepare':prep,'lookup':look,'join':join}[sys.argv[1]]()

