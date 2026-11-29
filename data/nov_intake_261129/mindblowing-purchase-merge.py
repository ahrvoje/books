from pathlib import Path
import json,re,collections
p=Path(__file__).parent
def read(n):return json.loads((p/n).read_text(encoding='utf-8-sig'))
def save(n,data):(p/n).write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n','utf-8')
def key(z):return z['title'],z['author']
def rank(z):
 fm=z['format']
 return (0 if 'paperback' in fm else 1 if 'hardcover' in fm or 'spiral' in fm else 2 if 'Kindle' in fm else 3,0 if '.de/' in z['url'] else 1,0 if z['url']==z['evidenceURL'] else 1)
vs={key(z):z for z in read('purchase-links-verified.json')}; logs=read('purchase-links-attempts.json')
extra=collections.defaultdict(list); German={z['id']:z for z in read('mindblowing-purchase-german-cards.json')}
for z in read('mindblowing-purchase-cached.json')+read('mindblowing-purchase-editionlang.json'):
 if any(t in z['sourceText'].casefold() for t in ['brave new world and brave new world revisited','collection set']):continue
 extra[key(z)].append(z)
for v in German.values():
 if v['chosen']:extra[key(v['chosen'])].append(v['chosen'])
for z in logs:
 k=key(z); cand=extra[k]+([vs[k]] if k in vs else [])
 if cand:vs[k]=min(cand,key=rank)
 z['attempts'].append({'market':'de','searchListing':German[z['id']]['note']})
 if any('file' in x for x in extra[k]):z['attempts'].append({'market':'com','savedSources':list(dict.fromkeys(x['file'] for x in extra[k] if 'file' in x))})
 r=vs.get(k)
 z['resolved']=bool(r);z['format']=r['format'] if r else None
 if r:z['url']=r['url']
 elif re.search(r'\(series\)|series$',z['title']):z['note']='Series nomination; a single matching edition was not established.'
 else:z['note']='No product and binding with a confirmed work, author, and English or Croatian language in retrieved evidence.'
save('purchase-links-verified.json',list(vs.values()));save('purchase-links-attempts.json',logs)
print(len(vs),len(logs),sum(v['resolved'] for v in logs),collections.Counter(x['format'] for x in vs.values()))

