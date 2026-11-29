import json,html,re
from pathlib import Path
p=Path(__file__).parent
def load(n):return json.loads((p/n).read_text('utf-8-sig'))
rows=load('mindblowing-purchase-previous-work.json');known={x['title']:x for x in load('prior-purchase-links-verified.json')};pub=load('mindblowing-purchase-prior-publishers.json')
def save(prefix,asin,fmt,url,proof):
 x=next(z for z in rows if z['title'].casefold().startswith(prefix.casefold()))
 known[x['title']]={'title':x['title'],'author':x['author'],'url':'https://www.amazon.com/dp/'+asin,'format':'Amazon.com English '+fmt,'evidenceURL':url,'sourceText':proof,'retrieved':'2026-11-29'}
for title,code,fmt,source,pubkey in [
 ("Napoleon's Buttons",'1585423319','paperback','https://www.ahml.info/catalog/record/6165710','napoleons-buttons'),
 ('The Cauldron','0593805054','hardcover','https://www.target.com/p/-/A-1006384995','the-cauldron'),
 ('Stolen Revolution','0385550316','hardcover','https://www.harvard.com/book/9780385550314','stolen-revolution'),
 ('The Infinity Machine','0593831845','hardcover','https://mitpressbookstore.mit.edu/book/9780593831847','the-infinity-machine')]:
 k=next(x for x in pub if pubkey in x['url']);assert any('"vendorIds":{"Amazon":"'+code+'"' in html.unescape(y) for y in k['links'])
 proof=k['title']+' | '+k['info'][0]+' | US publisher supplies Amazon vendor ID '+code+'. English edition identified by matching ISBN in '+source
 save(title,code,fmt,k['url'],proof)
save('The Lost Empire of Emanuel Nobel','1668074745','hardcover','https://douglasbrunt-author.com/',"Douglas Brunt’s official author page links the title to https://www.amazon.com/Lost-Empire-Emanuel-Nobel-Revolutionaries/dp/1668074745/. English hardcover; ISBN 9781668074749: https://www.target.com/p/-/A-1006772324")
save('Bullshit Jobs','150114331X','hardcover','https://www.amazon.com/dp/150114331X','The captured US Amazon product identifies David Graeber and the work. Ajax Public Library records the first Simon & Schuster hardcover edition, language English, ISBN 150114331X and 9781501143311: https://discover.ajaxlibrary.ca/Record/145946')
save('Crowds and Power','0374518203','paperback','https://us.macmillan.com/books/9780374518202/crowdsandpower/','Macmillan’s Farrar, Straus and Giroux publisher page lists Crowds and Power, Elias Canetti, ISBN 9780374518202 with Amazon link https://www.amazon.com/dp/0374518203?tag=macmillan-20. Open Library identifies this English translation by the same ISBN; the library record and print edition establish the paperback: https://library.cca.edu/cgi-bin/koha/opac-ISBDdetail.pl?biblionumber=2400')
out=list(known.values());(p/'prior-purchase-links-verified.json').write_text(json.dumps(out,indent=2,ensure_ascii=False)+'\n','utf-8')
print(len(out),'unresolved:',[x['title'] for x in rows if x['title'] not in known])

