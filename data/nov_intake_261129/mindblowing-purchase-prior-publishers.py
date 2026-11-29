from pathlib import Path
from urllib import request,parse
import concurrent.futures,re,json
from lxml import html
p=Path(__file__).parent
urls=[
'https://www.penguinrandomhouse.com/books/292947/ghost-wars-by-steve-coll/9780143034667/',
'https://www.penguinrandomhouse.com/books/253133/crisis-in-the-red-zone-by-richard-preston/',
'https://www.penguinrandomhouse.com/books/288699/napoleons-buttons-by-penny-le-couteur/',
'https://www.penguinrandomhouse.com/books/803078/the-cauldron-by-simon-sebag-montefiore/',
'https://www.penguinrandomhouse.com/books/737493/stolen-revolution-by-yeganeh-torbati-and-bozorgmehr-sharafedin/9780385550314/',
'https://www.penguinrandomhouse.com/books/551601/frostbite-by-nicola-twilley/9780735223301/',
'https://www.penguinrandomhouse.com/books/555240/the-scout-mindset-by-julia-galef/',
'https://www.penguinrandomhouse.com/books/675683/poverty-by-america-by-matthew-desmond/9780593239933/',
'https://www.penguinrandomhouse.com/books/752231/the-infinity-machine-by-sebastian-mallaby/',
'https://us.macmillan.com/books/9780374607760/crowdsandpower/',
'https://www.simonandschuster.com/books/The-Code-Breaker/Walter-Isaacson/9781982115869',
'https://www.simonandschuster.com/books/Bullshit-Jobs/David-Graeber/9781501143335',
'https://www.simonandschuster.com/books/The-Lost-Empire-of-Emanuel-Nobel/Douglas-Brunt/9781668074756',
'https://www.hachettebookgroup.com/titles/annie-jacobsen/the-pentagons-brain/9780316371766/',
'https://wwnorton.com/books/9780393354775','https://wwnorton.com/books/9780393352979',
'https://press.princeton.edu/books/paperback/9780691227092/outside-the-box',
'https://www.harpercollins.com/products/the-rise-and-reign-of-the-mammals-steve-brusatte',
'https://www.harpercollins.com/products/how-to-build-a-car-adrian-newey']
def fetch(url):
 try:
  r=request.urlopen(request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=9)
  s=r.read(4500000).decode('utf-8','replace');h=html.fromstring(s)
  text=' '.join(' '.join(h.xpath('//body//text()[not(ancestor::script) and not(ancestor::style)]')).split())
  f={'url':r.geturl(),'title':' '.join(h.xpath('//title/text()')),'links':[],'info':[]}
  for expr in [r'https?[^"\s\']{0,100}(?:amazon\.com|amzn\.to)[^"\s\'<]{0,270}',r'.{0,100}Amazon.{0,160}']:
   f['links']+=list(dict.fromkeys(re.findall(expr,s.replace('\\/','/'),re.I)))[:20]
  for expr in [r'.{0,45}(?:Isbn|paperback|hardcover).{0,100}']:
   f['info']+=list(dict.fromkeys(re.findall(expr,text,re.I)))[:14]
  print(f['title'][:65],len(f['links']),flush=True);return f
 except Exception as e:return {'url':url,'note':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:d=list(pool.map(fetch,urls))
(p/'mindblowing-purchase-prior-publishers.json').write_text(json.dumps(d,indent=2,ensure_ascii=False),'utf-8')

