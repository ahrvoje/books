import urllib.request as u,concurrent.futures as T
from lxml import html
def f(z):
 asin,case=z
 headers= [{'User-Agent':'Mozilla/5.0','Accept-Language':'de-DE,de;q=0.9,en;q=0.8'}, {'User-Agent':'Mozilla/5.0'}, {'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}, {}][case]
 r=u.urlopen(u.Request('https://www.amazon.de/dp/'+asin,headers=headers),timeout=11);h=html.fromstring(r.read(2400000));print(asin,case,r.geturl(),h.xpath('//title/text()')[:1],h.xpath('//*[@id="productTitle"]/text()')[:1],flush=True)
with T.ThreadPoolExecutor(max_workers=3) as pool:
 for y in pool.map(f,[(a,k) for a in ['0375706399','0062691554'] for k in range(4)]):pass

