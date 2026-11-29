from pathlib import Path
from urllib import request,parse
from lxml import html
import re
p=Path(__file__).parent
ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
for market in ['de','com']:
 url='https://www.amazon.'+market+'/s?'+parse.urlencode({'k':'Solito Javier Zamora','i':'stripbooks'})
 try:
  r=request.urlopen(request.Request(url,headers={'User-Agent':ua}),timeout=7)
  h=html.fromstring(r.read(4000000))
  for e in h.xpath('//*[@data-component-type="s-search-result"][@data-asin]')[:2]:
   print(market,' '.join(' '.join(e.itertext()).split())[:550],flush=True)
   print([(a.get("href","")[:150],' '.join(' '.join(a.itertext()).split())[:110]) for a in e.xpath('.//a[@href]') if len(' '.join(' '.join(a.itertext()).split()))>2][:12],flush=True)
 except Exception as ex:print(str(ex))

