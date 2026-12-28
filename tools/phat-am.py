# Sửa chỗ bộ phiên âm espeak đọc nhầm, dùng chung cho tools/thu.py.
# tu_ipa: đổi phiên âm từ điển trong data/tu.json sang ký hiệu Kokoro. cau: sửa các từ viết giống nhau mà đọc khác nhau (read, close, use, lives...).
import re
NA='aeiouæɑɒɔəɛɜɪʊʌɐᵻɚɝ'
def tu_ipa(p,us):
    ra=[]
    for w in re.sub(r'[()‿]','',p).replace('.','').split():
        w=w.replace('r','ɹ').replace('g','ɡ')
        w=re.sub(r'ɜːɹ(?=[^'+NA+']|$)','ɜː',w) if us else w
        w=re.sub(r'əɹ(?=[^'+NA+']|$)','ɚ',w) if us else w
        w=re.sub(r'e(?![ɪə])','ɛ',w)
        if not us:w=re.sub(r'æ','a',w)
        w=re.sub(r'(?<=[tdsʃʒkpbɡfvz])([nl])(?=$|[^'+NA+r'ˈˌjɹlwh])',r'ə\1',w)
        # espeak đặt dấu nhấn ngay trước nguyên âm chứ không trước cả âm tiết
        w=re.sub(r'([ˈˌ])([^'+NA+r'ˈˌ]+)(?=['+NA+'])',r'\2\1',w);ra.append(w)
    return ' '.join(ra)
G=r"[^A-Za-z']"
# (từ, điều kiện trên [phần trước, phần sau] của câu, mẫu phiên âm cần tìm, thay phần nào)
L=[
 ('lives',lambda t,s:re.search(r"(only|cat|dog|hedgehog|lizard|designer|family|Olsen|he|she|who|it|that)\s$",t,re.I) or re.match(r'\s(in|on|next|near|behind|beside|there|alone|above|at|only)\b',s),r"l[ˈˌ]?(aɪ|ɪ)vz",lambda m:m.replace('aɪ','ɪ')),
 ('read',lambda t,s:(re.search(r"(^|[\s“\"])(she|he|author|Bình|Linh|manager|first|statement|judge|mayor|grandmother|mother|father|finally)\s$|picked up .* and\s$",t,re.I) and not re.search(r"(must|to|will|can|could|does|did|not)\s\w+\s$",t,re.I)) or re.search(r"(have|has|had|haven't|hasn't|been|was|were|is|are)\s(\w+\s)?$",t) and not re.search(r'\bto\s$',t) or re.search(r"\bI\s$",t) and re.search(r'^\s(your (article|letter|book|report|story)|that book|it yesterday|it on|it in the)',s),r"ɹ[ˈˌ]?(iː|ɛ)d",lambda m:m.replace('iː','ɛ')),
 ('close',lambda t,s:re.search(r"(^|[.!?”\"]\s|please\s|to\s|will\s|we\s|you\s|they\s|I'll\s|not\s|don't\s|(does|will) the \w+\s|or\s|do you\s|and\s|can\s|must\s|should\s|when (do|does) \w+ \w+\s)$",t,re.I) and not re.match(r'\s(to|by|enough|friend|game|look|together)\b',s),r"kl[ˈˌ]?(oʊ|əʊ)[sz]",lambda m:m[:-1]+'z'),
 ('use',lambda t,s:not re.search(r"(each|every|everyday|paper|water|daily|public|personal|the|of|for|in|heavy|own|energy|first|any|no|its|their|office|single|household|electricity|much)\s$",t,re.I) and not re.match(r"\s(to|of)\b",s) or re.search(r"\b(may|can|to|will|not|don't|please|you|we)\s$",t,re.I) and not re.match(r'\sto\b',s),r"j[ˈˌ]?uː[sz]",lambda m:m[:-1]+'z'),
 ('uses',lambda t,s:not re.search(r"(many|several|other|different|the|its)\s$",t,re.I),r"j[ˈˌ]?uː[sz]ᵻz",lambda m:m[:-3]+'zᵻz'),
 ('used',lambda t,s:bool(re.match(r'\sto\b',s)) and not re.search(r"\b(is|are|was|were|be|being)\s$",t) or re.search(r"(get|got|getting|gets|became)\s$",t),r"j[ˈˌ]?uː(z|s)(d|t)",lambda m:m[:-2]+'st'),
 ('refund',lambda t,s:not re.search(r"\b(to|will|can|only|we|not|cannot|you|must)\s$",t,re.I),r"ɹ[ˈˌ]?(iː|ᵻ|ɪ)f[ˈˌ]?ʌnd",lambda m:'ɹˈiːfʌnd'),
 ('refunds',lambda t,s:True,r"ɹ[ˈˌ]?(iː|ᵻ|ɪ)f[ˈˌ]?ʌndz",lambda m:'ɹˈiːfʌndz'),
 ('present',lambda t,s:bool(re.search(r"\b(rather|to|will|must|please|can)\s$",t,re.I)),r"pɹ[ˈˌ]?(ɛ|ɪ)z[ˈˌ]?(ə|ɛ)nt",lambda m:'pɹɪzˈɛnt'),
 ('produce',lambda t,s:bool(re.search(r"\b(fresh|local|the|and|of|organic|more|our)\s$",t,re.I)) and not re.match(r'\s(the|a|more|enough)\b',s),r"pɹ[ˈˌ]?(ə|oʊ|ɒ|əʊ)d[ˈˌ]?j?uːs",lambda m:'pɹˈɒdjuːs' if 'j' in m else 'pɹˈoʊduːs'),
 ('object',lambda t,s:bool(re.match(r'\sto\b',s)),r"[ˈˌ]?(ɑː|ɒ|ə)bdʒ[ˈˌ]?(ɛ|ɪ)kt",lambda m:'əbdʒˈɛkt'),
 ('attribute',lambda t,s:bool(re.match(r'\s(the|this|his|her|their|our)\b',s)),r"[ˈˌ]?(æ|a|ə|ɐ)tɹ[ˈˌ]?ɪbj[ˈˌ]?uːt",lambda m:'ətɹˈɪbjuːt'),
 ('insert',lambda t,s:True,r"[ˈˌ]?ɪns[ˈˌ]?ɜːt",lambda m:'ɪnsˈɜːt'),
 ('alternate',lambda t,s:bool(re.match(r'\s(route|plan|day|days|date|way)',s)),r"[ˈˌ]?(ɔː|ɒ)lt[ˈˌ]?(ɜː|ɚ|ə)nət",lambda m:'ˈɔːltənət'),
 ('excuse',lambda t,s:True,r"[ɛɪ]ksk[ˈˌ]?j[ˈˌ]?uː[sz]",None),
]
# danh xưng: espeak đọc "Ms." thành từng chữ M-S, còn dấu chấm sau Mr., Mrs., Dr. và A.M., P.M. giữa câu thì làm giọng ngắt hơi như hết câu. Trả về chữ đưa cho máy phiên âm, chữ hiện trên màn hình giữ nguyên
def chu(c):
    c=re.sub(r"\bMs\.?(?=\s+[A-Z])",'Miz',c)
    c=re.sub(r"\bMr\.(?=\s+[A-Z])",'Mister',c);c=re.sub(r"\bMrs\.(?=\s+[A-Z])",'Mrs',c);c=re.sub(r"\bDr\.(?=\s+[A-Z])",'Doctor',c)
    return re.sub(r"\b([AaPp])\.([Mm])\.(?=\s+[a-z])",lambda m:(m[1]+m[2]).upper(),c)
def cau(c,ph):
    for tu,dk,mau,doi in L:
        v=[m for m in re.finditer(r"(?<![A-Za-z'’])"+tu+r"(?![A-Za-z'’])",c,re.I)]
        if not v:continue
        q=list(re.finditer(r'(?<![\w'+NA+r'ːˈˌ])[ˈˌ]?'+mau+r'(?![\w'+NA+'ː])',ph))
        if len(q)!=len(v):continue
        for m,p in list(zip(v,q))[::-1]:
            t,s=c[:m.start()],c[m.end():]
            if tu=='excuse':x=p.group(0)[:-1]+('z' if re.match(r'\s(me|us|him|the|my)\b',s) else 's')
            elif dk(t,s):x=doi(p.group(0))
            else:continue
            ph=ph[:p.start()]+x+ph[p.end():]
    return ph

# Từ mà espeak đọc sai so với từ điển Cambridge: tools/phat-am-tu.txt, mỗi dòng từ|Mỹ|Anh|câu (câu=1: sửa cả khi từ nằm trong câu; 0: chỉ khi thu riêng từ đó, vì trong câu còn tùy danh từ hay động từ).
import os
TU={}
_f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'phat-am-tu.txt')
if os.path.exists(_f):
    for _l in open(_f,encoding='utf8'):
        if _l.strip() and _l[0]!='#':
            _w,_u,_k,_c=_l.rstrip('\n').split('|');TU[_w]=(_u,_k,_c=='1')
_tron=lambda x:re.sub('[ˈˌ]','',x)
def _goc(x):
    for d in ('','s','es','ed','ing','ly','er','ers'):
        if d and not x.endswith(d):continue
        g=x[:-len(d)] if d else x
        for y in ((g,) if not d or d in('s','ly') else (g,g+'e')):
            if y in TU:return y
# từ một âm tiết trong từ điển không ghi dấu nhấn: lấy theo dấu espeak đã đặt
_nhan=lambda d,cu:d if re.search('[ˈˌ]',d) or not re.search('[ˈˌ]',cu) else re.sub('(['+NA+'])',re.search('[ˈˌ]',cu)[0]+r'\1',d,count=1)
# c: lời, ph: phiên âm espeak của cả lời, us: giọng Mỹ, doc: hàm đọc một từ ra phiên âm espeak
def tu(c,ph,us,doc):
    x=TU.get(c.strip().lower())
    if x and x[0 if us else 1]:return _nhan(tu_ipa(x[0 if us else 1],us),'ˈ')
    ds=list(re.finditer(r"[^\s.,;:!?¡¿—…\"«»“”()]+",ph));i=0
    for m in re.finditer(r"[A-Za-z]+(?:['’-][A-Za-z]+)*",c):
        w=m[0].lower();g=_goc(w)
        if not g or not TU[g][2] or not TU[g][0 if us else 1]:continue
        cu=doc(w);dich=tu_ipa(TU[g][0 if us else 1],us)
        if w!=g:
            b=doc(g)
            if not _tron(cu).startswith(_tron(b)):continue
            dich+=_tron(cu)[len(_tron(b)):]
        for k in range(i,len(ds)):
            z=ds[k][0]
            if _tron(z) in(_tron(cu),_tron(cu)+'ɹ'):
                ds[k]=[_nhan(dich,z)+('ɹ' if _tron(z)!=_tron(cu) and not dich.endswith('ɹ') else ''),ds[k].start(),ds[k].end()];i=k+1;break
    ra='';v=0
    for d in ds:
        if isinstance(d,list):ra+=ph[v:d[1]]+d[0];v=d[2]
    return ra+ph[v:]
