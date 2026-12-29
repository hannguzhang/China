# cặp chữ liền nhau có hơn một cách đọc trong mọi dữ liệu HSK 6
import re,sys,unicodedata
from collections import defaultdict
sys.path.insert(0,'.')
HAN=re.compile('[\u4e00-\u9fff]')
ini='zh ch sh b p m f d t n l g k h j q x r z c s y w'.split()+['']
fin='iang iong uang ueng ang eng ing ong ian iao uai uan üan ai ei ao ou an en in un ün ia ie iu ua uo ui üe ue er a o e i u ü'.split()
SY={a+b for a in ini for b in fin}|{'ng','n','r'}
def bare(s): return unicodedata.normalize('NFC',''.join(c for c in unicodedata.normalize('NFD',s) if c not in '\u0300\u0301\u0304\u030c')).lower()
def split(p,h):
    q=unicodedata.normalize('NFC',p); cut=set(); k=0
    for ch in q:
        if re.match(r"[A-Za-z\u00c0-\u024f\u1e00-\u1eff]",ch): k+=1
        else: cut.add(k)
    p=re.sub(r"[^A-Za-z\u00c0-\u024f\u1e00-\u1eff]",'',unicodedata.normalize('NFC',p)); b=bare(p)
    if len(b)!=len(p): return None
    bad=set()
    def go(i,k):
        if k==len(h): return [] if i==len(b) else None
        if (i,k) in bad or len(b)-i<len(h)-k: return None
        if h[k]=='儿' and b[i:i+1]=='r':
            r=go(i+1,k+1)
            if r is not None: return ['r']+r
        for L in range(6,0,-1):
            if b[i:i+L] in SY and len(b)>=i+L and (b[i:i+L] not in('ng','n','r') or h[k]=='嗯') and (i+L==len(b) or i+L in cut or b[i+L] not in 'aeiouü'):
                r=go(i+L,k+1)
                if r is not None: return [p[i:i+L]]+r
        bad.add((i,k)); return None
    return go(0,0)
sys.setrecursionlimit(9000)
C=defaultdict(lambda:defaultdict(list)); n=0; lech=[]
def cap(c,p,src):
    global n
    # tách theo câu để khớp chắc hơn
    cs=[x for x in re.split(r'[。？！，、：…]',c) if HAN.search(x)]; ps=[x for x in re.split(r'[.?!,:…]',p) if re.search('[a-zA-Z\u00c0-\u01ff]',x)]
    if len(cs)!=len(ps): cs,ps=[c],[p]
    for a,b in zip(cs,ps):
        h=''.join(HAN.findall(a)); s=split(b,h)
        if s is None: lech.append((src,a,b)); continue
        n+=1; s=[x.lower() for x in s]
        for i in range(len(h)-1): C[h[i:i+2]][s[i]+' '+s[i+1]].append(src+':'+h[max(0,i-5):i+7])
VI=re.compile('[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]',re.I)
for f in sys.argv[1:]:
    t=open(f,encoding='utf8').read(); src=re.sub(r'.*data-|-hsk6|\.js','',f)
    ss=[]
    for m in re.finditer(r'"((?:[^"\\]|\\.)*)"',t): ss+=m.group(1).split('|')+['']
    if f.endswith('data-hsk6.js'):
        ss=[]
        for l in re.findall(r'^[^`\["/].*\|.*$',t,re.M): ss+=l.split('|')+['']
    ss=[x for x in ss]
    prev=None
    for x in ss:
        if x=='' : continue
        if x in('lines','ls','text'): prev=None; continue
        if HAN.search(x): prev=x if not re.search('[a-zA-Zà-ỹ]',x) else None
        else:
            if prev and re.search('[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜa-z]',x) and not VI.search(x): cap(prev,x,src)
            prev=None
print(n,'mệnh đề; không khớp',len(lech))
for x in lech[:25]: print('LỆCH',x)
for k,v in sorted(C.items()):
    if len(v)>1:
        print(k,' || '.join(y+' ×%d'%len(L)+(' '+' ; '.join(L[:4]) if len(L)<=6 else '') for y,L in sorted(v.items(),key=lambda z:-len(z[1]))))
