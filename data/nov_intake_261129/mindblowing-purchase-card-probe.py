from pathlib import Path
from urllib import request,parse
from lxml import html
import re
ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
url='https://www.amazon.de/s?'+parse.urlencode({'k':'Solito Javier Zamora','i':'stripbooks'})
r=request.urlopen(request.Request(url,headers={'User-Agent':ua}),timeout=8);h=html.fromstring(r.read(5000000))
for e in h.xpath('//*[@data-component-type="s-search-result"][@data-asin]')[:4]:
 print('card '+str(e.get('data-asin'))+' '+' '.join(' '.join(e.itertext()).split())[:260])
for el in h.xpath('//a[.//span[normalize-space(text())="Englisch"] or normalize-space(text())="Englisch" or .//span[normalize-space(text())="Englischsprachig"]]'):
 print('FACET',el.get('href',''))

