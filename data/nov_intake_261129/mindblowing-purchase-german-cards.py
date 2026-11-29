from pathlib import Path
import importlib.util,collections,re,concurrent.futures
from urllib import request,parse
from lxml import html
p=Path(__file__).parent
sp=importlib.util.spec_from_file_location('purchases',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
def page(z):
 short=m.sub(z['title'])
 q=short+' '+z['author']
 url='https://www.amazon.de/s?'+parse.urlencode({'k':q,'i':'stripbooks'})
 try:
  r=request.urlopen(request.Request(url,headers={'User-Agent':ua}),timeout=9)
  h=html.fromstring(r.read(4000000))
 except Exception as ex:return [],str(ex).split('\n')[0][:100]
 found=[];cards=h.xpath('//*[@data-component-type="s-search-result"][@data-asin]')
 for el in cards[:35]:
  val=el.get('data-asin','');title=m.one(el,'.//h2')
  text=' '.join(' '.join(el.itertext()).split())
  if not title or not re.fullmatch(r'[A-Z0-9]{10}',val) or not m.workmatch(z,title,text[:max(250,len(title)+140)]):continue
  lang=re.search(r'\b(Englische|Kroatische) Ausgabe\b',text,re.I)
  if not lang:continue
  matches=[]
  for a in el.xpath('.//a[@href]'):
   href=a.get('href','');t=' '.join(' '.join(a.itertext()).split())
   if len(t)>28:continue
   ma=re.search(r'/dp/([A-Z0-9]{10})\b',href,re.I);fmt=m.binding(t)
   if ma and fmt and ma[1].upper()==val:matches.append((fmt,t))
  if not matches:continue
  fmt=m.binding(matches[0][1]);direct='https://www.amazon.de/dp/'+val
  prefix=text[:min(len(text),max((lang.end()+140),len(title)+120))]
  proof=prefix+' | '+matches[0][1]+' product link in this result: '+direct
  found.append({'title':z['title'],'author':z['author'],'url':direct,'format':'Amazon.de '+('English' if lang[1].lower().startswith('engl') else 'Croatian')+' '+fmt,'evidenceURL':url,'sourceText':proof,'retrieved':'2026-11-29'})
 found.sort(key=lambda z:0 if z['format'].endswith('paperback') else 1 if z['format'].endswith('hardcover') else 2 if 'Kindle' in z['format'] else 3)
 return found[:1],str(len(cards))+' search results checked'
ws=m.read(p/'mindblowing-purchase-work.json')
out=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
 fut={pool.submit(page,z):z for z in ws}
 for n,t in enumerate(concurrent.futures.as_completed(fut),1):
  z=fut[t];data,notes=t.result();out.append({'id':z['id'],'chosen':data[0] if data else None,'note':notes})
  if n%20==0 or n==len(ws):
   m.save(p/'mindblowing-purchase-german-cards.json',out)
   print(n,'checked',sum(bool(x['chosen']) for x in out),'confirmed',flush=True)

