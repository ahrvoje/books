from pathlib import Path
import json,collections
p=Path(__file__).parent
def load(n):return json.loads((p/n).read_text(encoding='utf-8-sig'))
w=load('mindblowing-purchase-previous-work.json');v=load('prior-purchase-links-verified.json')
for prefix,asin,ev,memo in [
 ('The Rise and Reign of the Mammals','0062951513','https://www.kirkusreviews.com/book-reviews/steve-brusatte/the-rise-and-reign-of-the-mammals/','Kirkus identifies Steve Brusatte, the book title and ISBN 9780062951519; the Amazon button points directly to ASIN 0062951513. English-language hardcover format for this ISBN corroborated by https://www.alibris.com/search/books/isbn/9780062951519 and https://booksrun.com/9780062951519-the-rise-and-reign-of-the-mammals-a-new-history-from-the-shadow-of-the-dinosaurs-to-us-a-bestselling-book-on-the-natural-history-of-mammalian-evolution-hardcover.'),
 ('Outside the Box','069119176X','https://www.kirkusreviews.com/book-reviews/marc-levinson/outside-the-box-globalization/','Kirkus identifies Marc Levinson, the book title and ISBN 9780691191768; its Amazon button points directly to ASIN 069119176X. Same-edition hardcover and English language are also recorded by https://www.booktopia.com.au/outside-the-box-marc-levinson/book/9780691191768.html.'),
 ('How to Build a Car','000819680X','https://f1chronicle.com/book-review-how-to-build-a-car/','The review identifies Adrian Newey, the title, English publication language, hardcover, and ISBNs 000819680X and 9780008196806. The Buy on Amazon link points to https://www.amazon.com/dp/000819680X.')]:
 x=next(z for z in w if z['title'].casefold().startswith(prefix.casefold()))
 v.append({'title':x['title'],'author':x['author'],'url':'https://www.amazon.com/dp/'+asin,'format':'Amazon.com English hardcover','evidenceURL':ev,'sourceText':memo,'retrieved':'2026-11-29'})
assert len(v)==len(w)==len({x['title'] for x in v})==len({x['url'] for x in v})
assert {(x['title'],x['author']) for x in v}=={(x['title'],x['author']) for x in w}
(p/'prior-purchase-links-verified.json').write_text(json.dumps(v,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
print(len(v),collections.Counter(x['format'] for x in v))

