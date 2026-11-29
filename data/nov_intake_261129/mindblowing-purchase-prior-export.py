from pathlib import Path
import json,re,html,importlib.util
from urllib import request,parse
p=Path(__file__).parent
sp=importlib.util.spec_from_file_location('pu',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
ws=m.read(p/'mindblowing-purchase-previous-work.json'); pubs=m.read(p/'mindblowing-purchase-prior-publishers.json')
def norm(s):return m.norm(s)
def read(n):return m.read(p/n)
out={};cand=[]
for v in read('mindblowing-purchase-prior-joined.json'):out[v['title']]=v
for x in pubs:
 if 'www.penguinrandomhouse.com/' not in x['url'] or not x.get('title'):continue
 title=x['title'];by=title; isbn=re.search(r'\b97[89]\d{10}\b',title)
 if not isbn:continue
 asin=m.isbn10(isbn[0]); row=next((z for z in ws if m.workmatch(z,title,by)),None)
 if not row:
  row=next((z for z in ws if m.simple(norm(m.sub(z['title']))) in norm(title) and norm(m.lead(z['author'])) in norm(title)),None)
 if not row:continue
 prf=next((x1 for x1 in x['links'] if '"vendorIds":{"Amazon":"'+asin+'"' in html.unescape(x1)),None)
 fm=m.binding(x['info'][0].split('Buy from')[0]) if x['info'] else None
 if not fm or not prf:continue
 cand.append((row,asin,fm,x['url'],title+' | '+x['info'][0]+' | Amazon vendor ID '+asin))
z=next(z for z in ws if z['title'].startswith("The Pentagon's Brain"));cand.append((z,'0316371661','paperback','https://www.hbglibrary.com/titles/annie-jacobsen/the-pentagons-brain/9780316371667/',"The Pentagon’s Brain, Annie Jacobsen. Trade Paperback, Little, Brown Paperbacks; ISBN 9780316371667. Publisher's Amazon retailer link: https://www.amazon.com/gp/product/0316371661?tag=hacboogrosit-20."))
u='https://openlibrary.org/api/books?'+parse.urlencode({'bibkeys':','.join('ISBN:'+v for _,v,*_ in cand),'format':'json','jscmd':'details'})
try:
 r=request.urlopen(request.Request(u,headers={'User-Agent':'BibliographicEditionCheck/1.0'}),timeout=15);data=json.load(r)
except Exception as e:print(str(e));data={}
for row,v,fmt,publisher,s in cand:
 rec=data.get('ISBN:'+v,{});d=rec.get('details',{});lang=[x.get('key') for x in d.get('languages',[])];proof=''
 if lang==['/languages/eng'] and v in m.ids(' '.join((d.get('isbn_10') or [])+(d.get('isbn_13') or []))):proof=rec.get('info_url','')+' records ISBN '+v+' in English.'
 if not proof:
  print('Need explicit language',row['title'],v,lang);continue
 x={'title':row['title'],'author':row['author'],'url':'https://www.amazon.com/dp/'+v,'format':'Amazon.com English '+fmt,'evidenceURL':publisher,'sourceText':s+' | '+proof,'retrieved':'2026-11-29'}
 if row['title'] not in out or fmt=='paperback':out[row['title']]=x
m.save(p/'prior-purchase-links-verified.json',list(out.values()));m.save(p/'mindblowing-purchase-prior-lang.json',data)
print([(z['title'][:28],z['format']) for z in out.values()])

