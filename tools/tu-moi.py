# Gộp các chủ đề có sẵn phiên âm (tools/tu-5.txt trở đi, mỗi dòng 9 phần) vào data/tu.json, giữ nguyên 28 chủ đề đầu.
# Dùng: python3 tools/tu-moi.py
# Dòng: từ|loại từ|phiên âm Mỹ|phiên âm Anh|đọc gần giống|nghĩa|câu ví dụ|dịch câu|cách dùng
import json,re,glob
G=__file__.rsplit('/tools/',1)[0]+'/' if '/tools/' in __file__ else ''
T=[t for t in json.load(open(G+'data/tu.json',encoding='utf8')) if t['id']<=28];loi=[];co={w[0].lower():t['id'] for t in T for w in t['w']}
so=lambda f:int(re.search(r'tu-(\d+)',f)[1])
for f in sorted((f for f in glob.glob(G+'tools/tu-*.txt') if so(f)>=5),key=so):
    for n,l in enumerate(open(f,encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l:continue
        if l[0]=='#':
            i,vi,en=l[2:].split('|');T.append(dict(id=int(i),vi=vi,en=en,w=[]));continue
        a=[x.strip() for x in l.split('|')];cho=f"{f.split('/')[-1]}:{n} {a[0]}"
        if len(a)!=9 or not all(a):loi.append(cho+': cần đủ 9 phần');continue
        if a[0].lower() in co:loi.append(f"{cho}: trùng chủ đề {co[a[0].lower()]}")
        co[a[0].lower()]=T[-1]['id']
        if not re.search(r'(?<![A-Za-z])'+re.escape(a[0])+r'(?![A-Za-z])',a[6],re.I):loi.append(cho+': câu ví dụ không có đúng từ này')
        if any(p.strip() not in('n','v','adj','adv','pron','prep','conj','phr') for p in a[1].split(',')):loi.append(cho+': loại từ lạ')
        T[-1]['w'].append(a)
for i,t in enumerate(T,1):
    if t['id']!=i:loi.append(f"chủ đề {t['id']} sai thứ tự")
    if len(t['w'])!=15:loi.append(f"chủ đề {t['id']} có {len(t['w'])} từ, cần 15")
if loi:print('LỖI\n'+'\n'.join(loi));raise SystemExit(1)
json.dump(T,open(G+'data/tu.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(len(T),'chủ đề,',sum(len(t['w']) for t in T),'từ')
