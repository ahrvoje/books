import json,re,unicodedata
from pathlib import Path
D=Path('data/dec_intake_261211')
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def norm(s):return ''.join(ch for ch in unicodedata.normalize('NFKD',s.lower()) if ch.isalnum())
i=read(D/'inventory.json');m=read(D/'possible-matches.json'); sources=read(D/'sources.json')
c=read(read('data/catalog.json')['compiled']);ex=c['exclusions'];sc=c['currentBooks']
dec={};known={}
def add(src,v,rule,detail,old=None,author=None):
 t=v['title'];a=author or v['author'].split(', tr.')[0]
 if not old:
  bs=[b for b in ex if norm(b['title'].split(':')[0])==norm(t.split(':')[0]) and (not a or norm(a.split()[-1]) in norm(b['author']))]
  if len(bs)==1:old=bs[0]['id']
 key=old or norm(a)+'-'+norm(t.split(':')[0]);d=dec.setdefault(key,dict(title=t,author=a,rule=rule,note=detail,ids=[],old=old))
 if src not in d['ids']:d['ids'].append(src)
 known[(src,t)]=key
for j,v in enumerate(i['newyorker']):
 if v['genre'] in ('Fiction','Poetry') and v['title']!='Said the Dead':
  add(330,v,'H2' if v['genre']=='Fiction' else 'H7','The New Yorker identifies the work as '+v['genre'].lower()+' on its individual review card.')
fiction=list(range(4,9))+[0,2,10,11,12,13,15,17,18,19,22,23,24,25,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,47,48,49,50,54,55,56,57,58,65,66,67,68,69,70,72,75,77,78,79,80,81,82,92,95,100,105,112,113,116,117,118,119,129,130,132,133,140,141,142,144,145,148,162,163,167,169,170,181,182,183,192,193,200,201,202,204,205,206,207,211,219,220,221,222,234,236,239,240,244,245]
for j in fiction:
 v=i['lithubpart2'][j];add(345,v,'H2','The Lit Hub entry describes a fictional narrative or collection of stories.')
for j in [74,237,246]:add(345,i['lithubpart2'][j],'H7','Collection of poetry identified in the Lit Hub entry.')
for j in [0,3,4,5,6,7,8,9,10,12,13,16,17,18,19,20,21,22,23]:add(346,i['lithubjuly'][j],'H2','Lit Hub describes the fictional narrative in its July and Beyond section.')
for j in [3,4,10,11,13]:add(334,i['askhn'][j],'H2','The reader names this novel or novella.',old='sr-u0546' if j==10 else None)
add(334,i['askhn'][15],'H5','Dawkins described the intended readership as teenagers. The age exclusion precedes consideration of doctrine. https://premierchristian.news/us/news/article/god-delusion-for-kids-richard-dawkins-working-on-new-atheism-books')
for j,rule,author,old in [(7,'H3','Grégoire Nicolis and Ilya Prigogine',None),(8,'H3','George A. Cowan, David Pines and David Meltzer (editors)',None),(9,'H3','Steven H. Strogatz','h0599'),(10,'H3','Mark Newman',None),(11,'H3','Stefan Thurner, Rudolf Hanel and Peter Klimek',None)]:
 v=i['santafe'][j];detail='SFI identifies this as a specialist textbook and describes the technical subjects it teaches.' if j!=8 else 'Workshop proceedings develop specialist models including a lambda-calculus treatment of chemical reactions. The individual papers and transcribed discussions assume technical background. https://www-users.york.ac.uk/~ss44/books/pages/c/GeorgeACowan.htm'
 add(336,v,rule,detail,old,author)
for id,v in m.items():
 if v['status']!='excluded':continue
 b=next(b for b in ex if b['id']==id)
 for src,t,a in v['hits']:
  if src==345 and norm(a.split(', tr.')[0])!=norm(b['author']):continue
  if (src,t) in known:continue
  if a and not any(norm(x) in norm(b['author']) for x in a.split()[-1:]):continue
  add(src,dict(title=b['title'],author=b['author']),'H2' if b.get('exclusion','').lower()=='fiction' else b.get('exclusion','Hard exclusion'),b.get('reason') or b.get('note') or 'The previous hard exclusion still applies to the identified work.',id)
for j,id in [(6,'intake-0601')]:add(335,i['hackerbooks'][j],'H3','Specialist compiler design textbook.',id,'Alfred V. Aho and coauthors')
add(335,i['hackerbooks'][16],'H3','The book teaches how to implement interpreters through two working implementations.',None,'Robert Nystrom')
for s in sources:
 for v in i[s['short']]:
  for d in list(dec.values()):
   if norm(v['title'])!=norm(d['title']) or not v['author'] or not d['author']:continue
   if norm(v['author'].split(', tr.')[0])!=norm(d['author']):continue
   if s['id'] not in d['ids']:d['ids'].append(s['id'])
for d in dec.values():
 d['ids'].sort()
 if not d['author'] and not d['old']:raise ValueError(d)
(D/'exclusion-decisions.json').write_text(json.dumps(list(dec.values()),ensure_ascii=False,indent=2),encoding='utf-8')
print(len(dec))

