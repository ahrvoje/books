from pathlib import Path
import json,re,collections
p=Path(__file__).parent
def read(n):return json.loads((p/n).read_text(encoding='utf-8-sig'))
def save(n,data):(p/n).write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n','utf-8')
def key(z):return z['title'],z['author']
def rank(z):
 fm=z['format']
 return (0 if 'paperback' in fm else 1 if 'hardcover' in fm or 'spiral' in fm else 2 if 'Kindle' in fm else 3,0 if '.de/' in z['url'] else 1,0 if z['url']==z['evidenceURL'] else 1, 1 if re.search(r'large print|dyslexia|giant print',z['sourceText'],re.I) else 0,0 if re.search(r'\bFormat:\s*|Selected edition: ',z['sourceText'],re.I) else 1)
ws=read('mindblowing-purchase-all-work.json');old=read('purchase-links-verified.json');vs={key(z):z for z in old};prev={z['id']:z for z in read('purchase-links-attempts.json')};direct={x['id']:x for x in read('mindblowing-purchase-all-direct.json')}
extra=collections.defaultdict(list);index=read('mindblowing-purchase-all-index.json');prod=collections.defaultdict(list)
for e in index['products']:prod[e['id']].append(e['asin'])
sources=['mindblowing-purchase-cached-all.json','mindblowing-purchase-editionlang-all.json','mindblowing-purchase-all-joined.json']
for file in sources:
 f=p/file
 if not f.exists():continue
 for z in read(file):
  sentence=z['sourceText'].casefold()
  if any(t in sentence for t in ['brave new world and brave new world revisited','collection set','boxed set','study guide for','a summary of']):continue
  extra[key(z)].append(z)
vi=set()
for z in ws:
 k=key(z);id=z['id'];options=extra[k]+([vs[k]] if k in vs else [])
 if direct.get(id,{}).get('chosen'):options.append(direct[id]['chosen'])
 if options:
  v=min(options,key=rank);v['sourceText']=re.sub(r'^.*?Please try your request again later\. OK\s*','',v['sourceText'],count=1) if not 'Supporting edition record:' in v['sourceText'] else v['sourceText']
  vs[k]=v;vi.add(id)
out=[]
for z in ws:
 id=z['id'];k=key(z);v=vs.get(k);prior=prev.get(id,{})
 outrow={'id':id,'title':z['title'],'author':z['author'],'startingURL':z['seedURL'],'resolved':bool(v),'url':v['url'] if v else None,'format':v['format'] if v else None,'attempts':prior.get('attempts',[])}
 d=direct.get(id,{})
 if d.get('requests'):outrow['productPageChecks']=d['requests']
 if d.get('note'):outrow['earlierChecks']=d['note']
 outrow['cachedAmazonProductIdentifiers']=list(dict.fromkeys(prod[id]))
 if v:outrow['evidenceURL']=v['evidenceURL']
 elif re.search(r'\bseries\b|collected works',z['title'],re.I):outrow['note']='A specific edition could not be matched to the series nomination.'
 elif not prod[id]:outrow['note']='The saved sources did not verify an Amazon product, author, language and binding together. Live storefront responses also did not establish a matching listing.'
 else:outrow['note']='Potential product IDs exist, but their work identity, author, language or binding could not be confirmed for the same Amazon edition.'
 out.append(outrow)
save('purchase-links-verified.json',list(vs.values()));save('purchase-links-attempts.json',out)
print('Total, verified, formats, tracked',len(ws),len(vs),dict(collections.Counter(x['format'] for x in vs.values())),len(out))

