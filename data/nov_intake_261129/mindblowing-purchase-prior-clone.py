from pathlib import Path
p=Path(__file__).parent
s=(p/'mindblowing-purchase-all-joins.py').read_text('utf-8-sig')
for a,b in [('mindblowing-purchase-all-work','mindblowing-purchase-previous-work'),('mindblowing-purchase-all-index','mindblowing-purchase-prior-index'),('mindblowing-purchase-openlibrary','mindblowing-purchase-prior-openlibrary'),('mindblowing-purchase-all-joined','mindblowing-purchase-prior-joined'),("(p/'raw'/'metadata')","(p/'mindblowing-purchase-prior-docs')"),("'raw/metadata/'+f.name","r.get('source_file',str(f))")]:
 s=s.replace(a,b)
(p/'mindblowing-purchase-prior-joins.py').write_text(s,'utf-8')
