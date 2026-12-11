import sys,json,re,html
from pathlib import Path
sys.path.insert(0,'node_modules/books-dec-parser')
from bs4 import BeautifulSoup
D=Path('data/dec_intake_261211')
sources=json.loads((D/'sources.json').read_text())
allrows={}
def txt(e):return ' '.join(e.stripped_strings) if e else ''
def splitby(v):return re.split(r' by ',v,maxsplit=1,flags=re.I)
def norm(v):return ' '.join(v.split()).strip()
for src in sources:
 k=src['short']; rows=[]
 def add(t,a='',g='',ctx=''):
  t=norm(t);a=norm(a)
  if t and not any(r['title'].casefold()==t.casefold() and r['author']==a for r in rows):rows.append(dict(title=t,author=a,genre=g,context=norm(ctx)))
 p=D/'raw'/f'{k}.rendered.html'
 if not p.exists():p=D/'raw'/f'{k}.html'
 s=BeautifulSoup(p.read_bytes(),'html.parser') if p.exists() else None
 if k=='newyorker':
  for h in s.select('main h3'):
   b=h.parent.parent; a=b.select_one('._9nqawd0');g=b.select_one('._3a5rotj')
   if a and g:add(txt(h),re.sub('^by ','',txt(a)),txt(g))
 if k=='chicago':
  for h in s.select('main h2'):add(txt(h),txt(h.find_next_sibling('p')).removeprefix('by '))
 if k in ['lithubjuly','lithubpart2']:
  for h in s.select('h3'):
   t=h.select_one('em a') or h.select_one('a[href*="bookshop.org"]')
   if t:add(txt(t),txt(h).split(txt(t))[0].strip(' ,'))
 if k=='behaviour':
  for h in s.select('h2.book-title'):add(txt(h.select_one('.title')),re.split(r'\bby ',txt(h))[-1])
 if k=='nextidea':
  for li in s.select('.post-content-area li'):
   t=li.select_one('em')
   if t:add(txt(t),txt(li).split(' by ')[-1].split('. View')[0])
 if k=='naturebrief':
  for t in s.select('.article__teaser p b'):add(txt(t),txt(t.find_next('i')))
 if k=='latimes':
  for el in s.select('[data-map-marker-title]'):
   v=el['data-map-marker-title'];pair=re.split('’ by |’ By ',v.strip('‘'),maxsplit=1)
   if len(pair)==2:add(*pair)
 if k=='scinews':
  for h in s.select('article h4'):add(txt(h),txt(h.find_next('em')))
 if k=='santafe':
  for p in s.select('.mission-secondary p'):
   a=p.find('a');e=p.find('em')
   if txt(a)=='More is Different':break
   if a and e and a.parent==p and e.parent==p:add(txt(a),txt(e).split(' (')[0])
 if k=='freedworld':
  for a in s.select('article strong'):add(*splitby(txt(a)))
 if k=='guardiansci':
  for a in s.select('article strong a'):
   if txt(a).strip(', '):add(('The ' if txt(a).startswith('Nerd Reich') else '')+txt(a))
 if k=='pachon':
  for a in s.select('.entry-content ol li a'):add(txt(a))
 if k=='hackerbooks':
  groups={}
  for a in s.select('a[href^="/book/"]'):
   t=re.sub('^\\d+\\s+','',txt(a));img=a.find('img')
   if img and img.get('alt','').startswith('Cover of '):t=img['alt'][9:]
   if t and '…' not in t and len(t)<160:groups.setdefault(a['href'],t)
  for t in groups.values():add(t)
 if k in ['mrbest','mrreading','arttech','decisions']:
  ls=(D/'raw'/f'{k}.lines').read_text(encoding='utf-8-sig').splitlines()
  for i,l in enumerate(ls):
   if k.startswith('mr'):
    if int(l.split('\t')[0]) not in (range(8,32) if k=='mrbest' else range(6,16)):continue
    for m in re.finditer(r'(?:^\d+\s+|There is |And )([^【]+?), 【\d+†([^†】]+)',l):
     a=m[1].removeprefix('There is ').removeprefix('And ');add(m[2].strip(':').replace('Master Musicians Vivaldi','Vivaldi'),a)
   else:
    m=re.match(r'(?:21\s+### (.+)|\d+\s+## 【\d+†([^】]+)】)',l)
    if m:
     a=next((v.split('\t')[1] for v in ls[i+1:i+5] if '\tBy ' in v),'')
     add(m[1] or m[2],', '.join(re.findall('【\\d+†([^】]+)】',a)))
 if k=='ftthread':
  for c in json.loads((D/'raw/ftthread.json').read_text())['comments']:
   genre=''
   for l in c['body'].splitlines():
    if l.startswith('#'):genre=l.strip('# ')
    if l.startswith('|') and not l.startswith(('|Book|','|:-','|---')):
     cells=l.strip('|').split('|')
     if len(cells)==2:add(*cells,genre)
 if k=='askhn':
  from html import unescape
  b=json.loads((D/'raw/askhn.json').read_text())['children'][0]['text']
  for m in re.finditer(r'<p>\d+\. (.*?) by ([^<(]+)',unescape(b)):add(m[1],m[2])
  add("A Devil’s Chaplain",'Richard Dawkins')
 if k=='anthropology':
  for t,a in [('Sapiens','Yuval Noah Harari'),('The Dawn of Everything','David Graeber and David Wengrow'),("Goliath’s Curse",'Luke Kemp'),('The Secret of Our Success','Joseph Henrich'),('The Language Puzzle','Steven Mithen')]:add(t,a)
 allrows[k]=rows
(D/'inventory.json').write_text(json.dumps(allrows,ensure_ascii=False,indent=2),encoding='utf-8')
print([(k,len(v)) for k,v in allrows.items()])
