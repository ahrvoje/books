from pathlib import Path
import importlib.util,re,collections,json
p=Path(__file__).parent;sp=importlib.util.spec_from_file_location('purchases',p/'mindblowing-purchase-remaining.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
add={x['id'] for x in m.read(p/'additions.json')['recommended']};vs={(x['title'],x['author']):x for x in m.read(p/'purchase-links-verified.json')};books=m.read(p/'compiled.json')['currentBooks'];previous={x['id']:x for x in m.read(p/'mindblowing-purchase-work.json')}
ws=[]
for z in sorted((x for x in books if x['id'] in add),key=lambda x:-x['unroundedTotal']):
 ids=m.ids(z['purchaseUrl'])
 previousids=previous.get(z['id'],{}).get('candidates',[])
 ids=list(dict.fromkeys(ids+previousids+m.ids(z.get('reader',''))+m.ids(z['amazon'].get('url') or '')+m.ids(' '.join(z.get('evidence',[])))))
 w={'id':z['id'],'title':z['title'],'author':z['author'],'seedURL':z['purchaseUrl'],'format':z['format'],'candidates':ids}
 ws.append(w)
m.save(p/'mindblowing-purchase-all-work.json',ws)
print(len(ws),'titles',sum(bool(x['candidates']) for x in ws),'seed identifiers,',len(vs),'known')

