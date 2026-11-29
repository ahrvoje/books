import json, re, unicodedata
from difflib import SequenceMatcher
from pathlib import Path
folder = Path(__file__).parent
def read(name):
    return json.loads((folder / name).read_text(encoding="utf-8-sig"))
def norm(text):
    s = unicodedata.normalize("NFKD", text).encode("ascii","ignore").decode().lower().replace("&"," and ")
    s = re.split("[:(]", s)[0]
    words = [x for x in re.findall(r"[a-z0-9]+", s) if x not in {"a","an","and","of","the","or","cycle","series","trilogy","novels","saga"}]
    return " ".join(words)
old = [x for x in read("prior-index.json") if not x[2]]
now = {}
for name in ["decisions.json", *[p.name for p in folder.glob("*-decisions.json")]]:
    for x in read(name):
        if x.get("author") and not (x.get("prior") or x.get("oldId")):
            now[(x["title"],x["author"])] = x
out=[]
for (title, author), b in now.items():
    a=norm(title)
    for id,t,_,status in old:
        c=norm(t)
        if min(len(a),len(c))<4: continue
        overlap = set(a.split()) & set(c.split())
        if not overlap: continue
        seq=SequenceMatcher(None,a,c).ratio()
        if seq>=0.72 or a.startswith(c+" ") or c.startswith(a+" "):
            out.append((title,author,t,id,round(seq,2)))
print("Checked", len(now), "candidate title-author pairs and",len(old),"historical empty-author entries")
for x in sorted(out): print(" | ".join(map(str,x)))
