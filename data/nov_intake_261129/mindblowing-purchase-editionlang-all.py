from pathlib import Path
import importlib.util,re,collections
p=Path(__file__).parent
sp=importlib.util.spec_from_file_location('purchases',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
ws=m.read(p/'mindblowing-purchase-all-work.json'); wanted={z['id']:z for z in ws}; buckets=collections.defaultdict(list)
for z in ws:buckets[m.norm(m.sub(z['title']))].append(z)
baseData=[];langib={}; langpat=re.compile(r'\b(?:language|sprache)\s*[:·|\s–-]+\s*(English|Englisch|Croatian|Kroatisch)\b',re.I)
for f in (p/'raw'/'metadata').glob('*.json'):
 d=m.read(f)
 for t,a in d.get('books',[]):
  for z in buckets.get(m.norm(m.sub(t)),[]):
   if m.lead(z['author']) not in m.norm(a):continue
   for r in d.get('citations',[]):
    url=r.get('url','');title=r.get('title','');body=r.get('content',''); s=' '.join(body.split());clean=re.sub(r'^Amazon\.(de|com):\s*','',title,flags=re.I)
    if not m.workmatch(z,clean,clean+' '+s[:350]):continue
    if re.search(r'collection set|bundle|brave new world and brave new world revisited|spielzeug|summary of|study guide',clean,re.I):continue
    aset=set(m.ids(url+' '+clean)); lang=langpat.search(s[:4800])
    if lang:
     for ed in aset:langib[(z['id'],ed)]=(url,lang[0])
    direct=re.search(r'https?://(?:www\.)?amazon\.(de|com)/(?:[^\s?#]+/)?(?:dp|gp/product)/([a-zA-Z0-9]{10})',url,re.I)
    if not direct:continue
    fm=re.search(r'\bby\s+([^|]{2,125}?)\((Author|Editor)\)(?:.{0,110}?\((?:Author|Editor|Translator|Foreword|Illustrator)\))?\s*Format:\s*(Paperback|Hardcover|Mass Market Paperback|Kindle Edition|Spiral-bound|Audible Audiobook)',s,re.I)
    if not fm:fm=re.search(r'\b(Paperback|Hardcover|Kindle Edition|Mass Market Paperback|Spiral-bound)\s*[–—-]\s*(?:[^\n|]{0,50}?,\s*)?(?:[a-z.]+\s+\d{1,2},\s+\d{4}|\d{4})\s+by\s+([^|]{2,90}?)\s*\((?:Author|Editor)\)',s,re.I)
    if not fm or m.lead(z['author']) not in m.norm(fm[0]):continue
    sn=s[max(0,fm.start()-max(len(z['title'])+50,110)):fm.end()]
    if m.simple(m.norm(m.sub(z['title']))) not in m.norm(sn):continue
    if re.search(r'(Spanish|German|French|Italian|Russian|Japanese|Portuguese|Chinese) Edition',sn+' '+title,re.I):continue
    local=lang[0] if lang else 'English Edition' if 'English Edition' in (sn+' '+title) else None
    fmt=m.binding(fm[0])
    if fmt:baseData.append((z,d.get('at','2026-11-29')[:10],direct[1].lower(),direct[2].upper(),fmt,url,sn,local,'raw/metadata/'+f.name))
out={}
for z,day,host,v,fmt,url,sn,local,fn in baseData:
 ext=langib.get((z['id'],v))
 if not local and not ext:continue
 u='https://www.amazon.'+host+'/dp/'+v
 ls=local if local else ext[1]+' (same edition, '+ext[0]+')'
 lg='Croatian' if re.search(r'Kroat|Croat',ls,re.I) else 'English'
 out[(z['id'],u)]={'title':z['title'],'author':z['author'],'url':u,'format':f'Amazon.{host} {lg} {fmt}','evidenceURL':url,'sourceText':sn+' | '+ls+' | Public listing in saved search body','retrieved':day,'file':fn}
m.save(p/'mindblowing-purchase-editionlang-all.json',list(out.values()));print('confirmed',len(out),len(set(k[0] for k in out)))

