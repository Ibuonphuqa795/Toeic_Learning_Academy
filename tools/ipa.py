# Dựng data/tu.json từ tools/tu-*.txt, lấy phiên âm từ bộ ipa-dict (giấy phép MIT)
import re,json,sys,glob
D=sys.argv[1]
def load(f):
    d={}
    for l in open(f,encoding='utf8'):
        w,p=l.rstrip('\n').split('\t');d[w]=[x.strip().strip('/') for x in p.split(',')]
    return d
US,UK=load(D+'/ipa_us.txt'),load(D+'/ipa_uk.txt')
V='aeiouæɑɒɔəɛɜɝɚɪʊʌɐᵻ'
def us(p):
    p=p.replace('ɫ','l').replace('ɹ','r').replace('ɝ','ɜːr').replace('ɚ','ər').replace('ɡ','ɡ')
    p=re.sub(r'(?<![aeo])u(?!ː)','uː',p);p=re.sub(r'ɔ(?!ɪ|ː|r)','ɔː',p);p=re.sub(r'ɑ(?!ː)','ɑː',p)
    p=re.sub(r'i(?=ː)','i',p);p=p.replace('eɪ','eɪ')
    return p
ONS={'pl','pr','bl','br','tr','dr','kl','kr','ɡl','ɡr','fl','fr','θr','ʃr','sp','st','sk','sl','sm','sn','sw','tw','kw','dw','spl','spr','str','skr','skw','pj','bj','kj','fj','mj','nj','vj','tj','dj','hj','lj','stj','skj','spj'}
def uk(p):
    p=p.replace('ɐ','ə').replace('ɹ','r').replace('əl','əl').replace('ᵻ','ɪ').replace('ɛ','e').replace('æ','æ').replace('eə','eə')
    for m in 'ˈˌ':
        while True:
            hit=re.search('([^'+V+'ˈˌː\\s]+)'+m+'(?=['+V+'])',p)
            if not hit:break
            c=hit.group(1);toks=re.findall('tʃ|dʒ|.',c);k=len(toks)
            first=hit.start()==0 or p[hit.start()-1]==' '
            if first: n=k
            else:
                n=1
                for j in (2,3):
                    if k>=j and ''.join(toks[-j:]) in ONS:n=j
                if toks[-1]=='ŋ':n=0
            if n==0: p=p[:hit.end(1)]+'\0'+p[hit.end():];continue
            on=''.join(toks[-n:]);co=''.join(toks[:-n]) if n<k else ''
            p=p[:hit.start(1)]+co+'\0'+on+p[hit.end():]
        p=p.replace('\0',m)
    return p
FIX={l.split('|')[0]:l.strip().split('|')[1:] for l in open('tools/ipa-sua.txt',encoding='utf8') if l.strip()}
def clean(p):
    # bỏ trọng âm phụ sau trọng âm chính, hoặc ngay sát trước nó
    if 'ˈ' in p:
        a,b=p.split('ˈ',1);b=b.replace('ˌ','')
        if a.startswith('ˌ') and len(re.findall('[aeiouæɑɒɔəɛɜɪʊʌ]+',a))<2:a=a[1:]
        p=a+'ˈ'+b
    if p.startswith('ˈ') and len(re.findall('[aeiouæɑɒɔəɛɜɪʊʌː]+',p))==1:p=p[1:]
    return p
def stressed(p,i):
    j=i
    while j>0 and p[j-1] not in V+'ː ':
        if p[j-1] in 'ˈˌ':return True
        j-=1
    return False
def us2(p):
    p=p.replace('ɫ','l').replace('ɹ','r').replace('ɚ','ər').replace('hw','w')
    o='';n=len(p)
    for i,c in enumerate(p):
        s=stressed(p,i);nx=p[i+1] if i+1<n else ''
        if c=='ɝ':o+='ɜːr' if s else 'ər'
        elif c=='ə' and s:o+='ʌ'
        elif c=='i':o+='iː' if s else ('i' if nx=='' or nx in V else 'ɪ')
        elif c=='u' and nx!='ː':o+='uː'
        elif c=='ɔ' and nx!='ɪ':o+='ɔː'
        elif c=='ɑ':o+='ɑː'
        elif c=='ɛ':o+='e'
        else:o+=c
    return clean(o).replace('aiə','aɪə').replace('ɔiə','ɔɪə')
def uk2(p):
    p=uk(p);p=re.sub('^ek(ˈs|sˈ)',r'ɪk\1',p);p=re.sub('^eɡˈz','ɪɡˈz',p);p=re.sub('^e(n|m)ˈ',r'ɪ\1ˈ',p)
    o='';i=0
    while i<len(p):
        if p[i:i+2] in('iə','ɪə'):o+='ɪə' if stressed(p,i) else 'iə';i+=2;continue
        if p[i:i+3]=='ɪeɪ':o+='ieɪ';i+=3;continue
        o+=p[i];i+=1
    return clean(o).replace('aiə','aɪə').replace('ɔiə','ɔɪə')
topics=[];miss=[]
for f in sorted(glob.glob('tools/tu-[1-4].txt')):
    for l in open(f,encoding='utf8'):
        l=l.rstrip('\n')
        if not l:continue
        if l[0]=='#':
            i,vi,en=l[2:].split('|');topics.append(dict(id=int(i),vi=vi,en=en,w=[]));continue
        w,pos,doc,vi,ex,exv,note=l.split('|')
        def get(d,fn):
            o=[]
            for t in w.split():
                if t not in d:
                    if w not in FIX:miss.append((w,t))
                    o.append('?')
                else:o.append(fn(d[t][0]))
            return ' '.join(o)
        a,b=get(US,us2),get(UK,uk2)
        if w in FIX:a,b=FIX[w][0] or a,FIX[w][1] or b
        if not re.search(r'\b'+re.escape(w)+r'\b',ex,re.I):print('EX?',w,'|',ex)
        topics[-1]['w'].append([w,pos,a,b,doc,vi,ex,exv,note])
ws=[x[0] for t in topics for x in t['w']]
print(len(topics),len(ws),'dup:',{x for x in ws if ws.count(x)>1},'miss:',miss)
json.dump(topics,open('data/tu.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
if len(sys.argv)>2:
    for t in topics:print(t['id'],' '.join(f"{x[0]}:{x[2]}:{x[3]}" for x in t['w']))
