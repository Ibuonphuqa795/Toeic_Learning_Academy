"""Nhạc nền của từng cảnh: bảy bản nhạc êm tự sáng tác, viết bằng nốt trong tệp này.
Chạy:  python3 tools/nhac.py <thư mục tạm> [tên bản...]   cần fluidsynth, ffmpeg, mido và bộ tiếng MuseScore General (giấy phép MIT).
Mỗi bản được dựng hai vòng rồi cắt vòng thứ hai nên nối vòng không nghe thấy chỗ ghép. Kết quả: am/nhac-<cảnh>.mp3 và data/nhac.json."""
import json,random,subprocess,sys,pathlib
import mido
G=pathlib.Path(__file__).resolve().parent.parent
SF=next(p for p in('/usr/share/sounds/sf3/MuseScore_General_Full.sf3','/usr/share/sounds/sf3/MuseScore_General_Lite.sf3','/usr/share/sounds/sf3/MuseScore_General.sf3','/usr/share/sounds/sf2/MuseScore_General_Full.sf2','/usr/share/sounds/sf2/MuseScore_General_Lite.sf2')if pathlib.Path(p).exists())
TPB=480
TEN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def cao(s):
    p=TEN[s[0]];s=s[1:]
    while s and s[0] in'#b':p+=1 if s[0]=='#' else -1;s=s[1:]
    return p+12*(int(s)+1) if s else p%12
HOP={'':[0,4,7],'add9':[0,4,7,14],'m':[0,3,7],'m7':[0,3,7,10],'m9':[0,3,7,10,14],'maj7':[0,4,7,11],'maj9':[0,4,7,11,14],'7':[0,4,7,10],'9':[0,4,7,10,14],'sus':[0,5,7],'7sus':[0,5,7,10],'9sus':[0,5,7,10,14],'6':[0,4,7,9],'13':[0,4,10,14,21]}
def hop(s):
    s,_,b=s.partition('/');i=2 if len(s)>1 and s[1] in'#b' else 1
    g=cao(s[:i]);return g,[(g+x)%12 for x in HOP[s[i:]]],cao(b) if b else g
def cau(s):
    r=[]
    for x in s.split():
        a,_,b=x.partition(':');r.append((None if a=='-' else cao(a),float(b)))
    return r
# nhạc cụ GM
PIANO,EP,CELESTA,HOP_NHAC,RUNG,GUITAR,BASS,DAY,PAD,SAO,TRUC,TRANH,HARP=0,4,8,10,11,24,32,48,89,73,77,107,46
BAN={
'thienmu':dict(ten='Chiều sông Hương',nhip=66,phach=4,dem='rai',dan=PIANO,trong='lac',
  A='Dadd9 Bm7 Gmaj7 A7sus Dadd9 F#m7 Gmaj7 A7sus',B='Gmaj7 A F#m7 Bm7 Em7 A7sus Dmaj7 A7sus',
  a1='A4:1 D5:1 F#5:1.5 E5:.5|D5:3 -:1|B4:1 D5:1 E5:1.5 F#5:.5|E5:3 -:1|F#5:1 A5:1 B5:1.5 A5:.5|F#5:2 E5:1 C#5:1|D5:1.5 B4:.5 A4:1 B4:1|A4:3 -:1',
  a2='A4:1 D5:1 F#5:1.5 E5:.5|D5:3 -:1|B4:1 D5:1 E5:1.5 F#5:.5|E5:3 -:1|F#5:1 A5:1 B5:1.5 A5:.5|F#5:2 E5:1 C#5:1|D5:1 E5:1 F#5:1 D5:1|E5:1.5 D5:2.5',
  b='B5:1 A5:.5 F#5:.5 D5:2|E5:1 F#5:.5 E5:.5 C#5:2|A5:1 F#5:.5 E5:.5 C#5:2|D5:1 E5:.5 F#5:.5 B4:2|G5:1 F#5:.5 E5:.5 B4:2|D5:1 E5:1 A5:2|F#5:3 E5:.5 D5:.5|E5:2 -:2',
  hat=[(SAO,0),(TRANH,0),(PIANO,0)],khuc='a1:0 a2:0 b:1 a1:2 a2:0 -:0'),
'ngomon':dict(ten='Sân Đại Nội',nhip=70,phach=4,dem='tia',dan=GUITAR,trong='go',
  A='Em7 Cmaj7 G D Em7 Am7 Cmaj7 D7sus',B='G D/F# Em7 Bm7 Cmaj7 G/B Am7 D7sus',
  a1='E5:.5 G5:.5 A5:1 B5:2|G5:1 E5:1 D5:2|D5:.5 E5:.5 G5:1 B4:2|A4:3 -:1|B4:.5 D5:.5 E5:1 G5:2|A5:1 G5:.5 E5:.5 C5:2|D5:.5 E5:.5 G5:1 E5:2|D5:3 -:1',
  a2='E5:.5 G5:.5 A5:1 B5:2|G5:1 E5:1 D5:2|D5:.5 E5:.5 G5:1 B4:2|A4:3 -:1|B4:.5 D5:.5 E5:1 G5:2|A5:1 G5:.5 E5:.5 C5:2|E5:1 G5:1 A5:1 G5:1|A5:1 G5:3',
  b='B5:2 A5:1 G5:1|A5:3 F#5:1|G5:2 E5:1 D5:1|D5:3 F#5:1|E5:1.5 G5:.5 E5:2|D5:2 B4:2|C5:1 E5:1 A5:1 G5:1|A5:3 -:1',
  hat=[(TRANH,0),(SAO,0),(PIANO,0)],khuc='a1:0 a2:0 b:1 a1:2 b:1 a2:0 -:0'),
'truongtien':dict(ten='Đèn trên cầu Trường Tiền',nhip=64,phach=4,dem='em',dan=EP,trong='choi',
  A='Fmaj9 Dm9 Bbmaj7 C9sus Am7 Dm7 Gm9 C7sus',B='Bbmaj7 C Am7 Dm7 Gm7 C7 Fmaj7 Fmaj7',
  a1='C5:1.5 A4:.5 C5:1 D5:1|E5:3 -:1|D5:1 F5:1 A5:1.5 G5:.5|F5:2 D5:2|E5:1 G5:1 A5:1 G5:.5 E5:.5|F5:3 -:1|D5:1 F5:1 A5:1 F5:1|G5:3 -:1',
  a2='C5:1.5 A4:.5 C5:1 D5:1|E5:3 -:1|D5:1 F5:1 A5:1.5 G5:.5|F5:2 D5:2|E5:1 G5:1 A5:1 G5:.5 E5:.5|F5:3 -:1|A5:1 F5:1 D5:1 Bb4:1|C5:3 -:1',
  b='A5:1.5 F5:.5 D5:2|G5:1.5 E5:.5 C5:2|E5:1 G5:1 C5:2|F5:1 E5:.5 D5:.5 A4:2|Bb4:1 D5:1 F5:1 A5:1|G5:2 E5:1 D5:1|C5:3 A4:1|C5:2 -:2',
  hat=[(RUNG,0),(PIANO,0),(SAO,0)],khuc='a1:0 a2:0 b:1 a1:2 a2:0 -:0'),
'haivan':dict(ten='Đường đèo Hải Vân',nhip=76,phach=4,dem='tia',dan=GUITAR,trong='lac',
  A='G Em7 Cadd9 D G/B Em7 Am7 D7sus',B='C D Bm7 Em C G/B Am7 D7sus',
  a1='D5:1 G5:1 B5:1.5 A5:.5|G5:3 -:1|E5:1 G5:1 A5:1.5 G5:.5|F#5:2 A5:2|B5:1.5 A5:.5 G5:1 D5:1|E5:3 G5:1|A5:1 G5:1 E5:1 C5:1|D5:3 -:1',
  a2='D5:1 G5:1 B5:1.5 A5:.5|G5:3 -:1|E5:1 G5:1 A5:1.5 G5:.5|F#5:2 A5:2|B5:1.5 A5:.5 G5:1 D5:1|E5:3 G5:1|A5:1 B5:1 C6:1 A5:1|G5:4',
  b='E5:1 G5:1 C6:2|B5:1 A5:1 F#5:2|F#5:1 A5:1 B5:2|G5:3 -:1|E5:1 G5:1 C6:1 B5:1|B5:1 G5:1 D5:2|C5:1 E5:1 G5:1 E5:1|A5:3 -:1',
  hat=[(PIANO,0),(SAO,0),(RUNG,0)],khuc='a1:0 a2:0 b:1 a1:2 b:0 a2:1 -:0'),
'bana':dict(ten='Mây Bà Nà',nhip=84,phach=3,dem='van',dan=PIANO,trong='',
  A='Eb Gm7 Abmaj7 Eb/G Fm7 Bb7sus Ebmaj7 Bb7sus',B='Cm7 Gm7 Abmaj7 Eb Fm7 Gm7 Abmaj7 Bb7sus',
  a1='G5:2 Bb5:1|F5:2 D5:1|Eb5:1 G5:1 C6:1|Bb5:3|Ab5:2 G5:1|F5:2 Eb5:1|G5:3|F5:2 -:1',
  a2='G5:2 Bb5:1|F5:2 D5:1|Eb5:1 G5:1 C6:1|Bb5:3|Ab5:2 G5:1|F5:1 Eb5:1 F5:1|Eb5:3|-:3',
  b='Eb5:1 G5:1 C6:1|D6:2 Bb5:1|C6:1 Bb5:1 G5:1|Bb5:3|C6:2 Ab5:1|Bb5:2 G5:1|Ab5:1 G5:1 Eb5:1|F5:3',
  hat=[(PIANO,0),(CELESTA,0),(SAO,0)],khuc='a1:0 a2:0 b:1 a1:2 b:0 a2:1 -:0'),
'caurong':dict(ten='Đêm sông Hàn',nhip=72,phach=4,dem='em',dan=EP,trong='lofi',
  A='Fmaj7 Em7 Dm9 Cmaj7 Fmaj7 Em7 Am9 Am7',B='Dm7 G13 Cmaj7 A7sus Dm7 G Cmaj7 E7sus',
  a1='E5:.5 G5:.5 A5:1 C6:1 A5:1|G5:3 -:1|F5:.5 A5:.5 G5:1 E5:1 D5:1|E5:3 -:1|A5:1 C6:1 B5:.5 A5:1.5|G5:2 E5:1 D5:1|C5:1 E5:1 B4:2|A4:3 -:1',
  a2='E5:.5 G5:.5 A5:1 C6:1 A5:1|G5:3 -:1|F5:.5 A5:.5 G5:1 E5:1 D5:1|E5:3 -:1|A5:1 C6:1 B5:.5 A5:1.5|G5:2 E5:1 G5:1|A5:4|-:4',
  b='D5:1 F5:1 A5:2|B5:1 A5:1 E5:2|G5:1.5 E5:.5 B4:2|D5:1 E5:3|F5:1 A5:1 C6:1 A5:1|B5:2 G5:2|E5:3 D5:1|E5:3 -:1',
  hat=[(PIANO,0),(RUNG,0),(GUITAR,0)],khuc='a1:0 a2:1 b:2 a1:0 b:1 a2:0 -:0'),
'hoian':dict(ten='Đèn lồng Hội An',nhip=68,phach=4,dem='tia',dan=GUITAR,trong='go',
  A='Am7 Fmaj7 C G Am7 Em7 Fmaj7 Gsus',B='F G Em7 Am7 Dm7 G C E7sus',
  a1='A4:1 C5:.5 D5:.5 E5:2|C5:1 A4:1 C5:2|E5:1 G5:.5 E5:.5 D5:1 C5:1|D5:3 -:1|E5:1 G5:.5 A5:.5 C6:2|B5:1 G5:1 E5:2|A5:1 G5:.5 E5:.5 C5:1 D5:1|D5:1 C5:3',
  a2='A4:1 C5:.5 D5:.5 E5:2|C5:1 A4:1 C5:2|E5:1 G5:.5 E5:.5 D5:1 C5:1|D5:3 -:1|E5:1 G5:.5 A5:.5 C6:2|B5:1 G5:1 E5:2|D5:1 E5:.5 D5:.5 C5:1 A4:1|C5:4',
  b='A5:1.5 C6:.5 A5:2|G5:1.5 A5:.5 D5:2|E5:1 G5:1 B5:2|A5:3 -:1|F5:1 A5:1 D6:1 C6:1|B5:2 G5:2|E5:1 G5:1 C6:2|B5:3 -:1',
  hat=[(SAO,0),(TRANH,0),(PIANO,0)],khuc='a1:0 a2:1 b:0 a1:2 a2:0 -:0')}
# độ to từng nhạc cụ khi giữ giai điệu
TO={PIANO:74,SAO:58,TRANH:66,RUNG:78,CELESTA:62,GUITAR:78}
def dung(ten):
    b=BAN[ten];R=random.Random(ten);nk=[];P=b['phach'];hat=b['hat']
    # kênh: 0 đệm, 1 trầm, 2 đệm dây, 3 nền ấm, 4.. giai điệu, 9 gõ
    def not_(k,p,t,d,v,lech=.012):
        v=max(8,min(118,int(v+R.uniform(-5,5))));t=max(0,t+R.uniform(-lech,lech)*b['nhip']/60);nk.append((t,k,p,max(.08,d),v))
    phan=b['khuc'].split();o=0;cu=None
    vong=[]
    for so,x in enumerate(phan):
        c,_,ai=x.partition(':');ai=int(ai);H=(b['B'] if c=='b' else b['A']).split();n=len(H) if c!='-' else 4;H=H[:n];day=.0 if so==0 else 1.
        if c!='-':
            t=o
            for i,o1 in enumerate(b[c].split('|')):
                L=cau(o1);assert abs(sum(z for _,z in L)-P)<1e-6,(ten,c,i,o1)
                for j,(p,d) in enumerate(L):
                    if p is not None:
                        pr=hat[ai][0];nhan=6 if j==0 else 0
                        not_(4+ai,p,t+.015,d*(.98 if pr in(SAO,)else 1.15),TO[pr]+nhan+(4 if c=='b' else 0))
                        # tiếng vọng nhẹ một quãng tám dưới ở lần nhắc lại, cho dày mà không chói
                        if so>=3 and d>=2 and pr!=SAO:not_(2,p-12,t+.02,d,34)
                        if pr==TRANH and d>=2:# đàn tranh á nhẹ lên nốt dài
                            for k,q in enumerate([-5,-3]):not_(4+ai,p+q,t-.16+k*.08,.12,38,.004)
                    t+=d
        for i,h in enumerate(H):
            t=o+i*P;g,am,tr=hop(h)
            # thế bấm gần thế trước nhất, nằm trong khoảng E3 đến G4
            ung=[]
            for goc in range(50,62):
                v=[];p=goc
                for a in am[1:] if len(am)>3 else am:
                    while p%12!=a:p+=1
                    v.append(p)
                v=sorted(set(v))
                if v[-1]<=(71 if h!='G13' else 78):ung.append(v)
            v=min(ung,key=lambda z:(abs(sum(z)/len(z)-(cu if cu else 60)),z[-1]-z[0]));cu=sum(v)/len(v)*.5+30
            tram=36+(tr-36%12)%12;tram=tram if tram>=40 else tram+12;tram-=12 if tram>50 else 0
            qu=tram+7 if (g+7)%12 in am and tr==g else tram+12
            m=day*1.
            if b['dem']=='rai':# piano rải
                L=[tram+12]+v;mau=[0,1,2,3,-1,3,2,1] if len(L)>3 else[0,1,2,1,-1,1,2,1]
                for k,j in enumerate(mau):
                    if k and R.random()<.1:continue
                    not_(0,L[j if j<len(L) else -1],t+k*.5,1.9 if k==0 else 1.1,(62 if k==0 else 50)+4*m)
            elif b['dem']=='tia':# guitar tỉa
                L=[tram+12 if tram<45 else tram]+v;mau=[0,2,3,1,-1,3,2,1]
                for k,j in enumerate(mau):
                    if k in(3,7) and R.random()<.18:continue
                    not_(0,L[min(j,len(L)-1)],t+k*.5,1.6,(60 if k in(0,4) else 48)+3*m)
            elif b['dem']=='van':
                not_(0,tram+12,t,2.8,62)
                for k in(1,2):
                    for p in v:not_(0,p,t+k+R.uniform(0,.03),.95,45+2*m)
            else:# đàn điện êm, đảo phách nhẹ
                for p in v:not_(0,p,t+R.uniform(0,.05),2.3,46)
                for p in v[-3:]:not_(0,p,t+2.5+.08,1.4,36)
                if i%2:not_(0,v[-1]+0,t+1.58,.5,32)
            if so or i>3:# trầm vào sau bốn ô nhịp đầu
                not_(1,tram,t,P*.5+.3 if P==4 else 2.6,58);
                if P==4:not_(1,qu if i%2 else tram,t+2.5 if b['dem']=='em' else t+2,1.4,48)
            if so:# nền ấm và đàn dây dâng dần
                for p in v[:3]:not_(3,p,t-.05,P+.25,40)
                if so>=2 and c!='-':
                    for p in(v[0]+12,v[-1]):not_(2,p,t-.08,P+.2,30 if c!='b' else 36)
            tg=b['trong'];ro=so or i>3
            if ro and tg in('lofi','choi'):
                s=.08
                not_(9,36,t,.3,50 if tg=='lofi' else 34,.004);
                if tg=='lofi':not_(9,36,t+2.5+s,.3,38,.004)
                for k in(1,3):not_(9,38 if tg=='choi' else 37,t+k,.3,30 if tg=='choi' else 42,.006)
                for k in range(8):not_(9,42,t+k*.5+(s if k%2 else 0),.1,(24 if k%2 else 30)-(6 if tg=='choi' else 0),.006)
            if ro and tg=='lac':
                for k in range(8):not_(9,70,t+k*.5,.1,[26,14,20,14][k%4],.006)
            if ro and tg=='go':
                for k,v0,p in((0,36,64),(1.5,24,63),(2,30,64),(3,26,63),(3.5,20,63)):not_(9,p,t+k,.2,v0,.008)
        o+=len(H)*P
    # nốt lấy đà rơi vào trước đầu bài thì vòng về cuối vòng
    return b,o,nk
def midi(ten,f):
    b,D,nk=dung(ten);m=mido.MidiFile(ticks_per_beat=TPB);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(b['nhip'])))
    ct=[b['dan'],BASS,DAY,PAD]+[h[0] for h in b['hat']];am={PIANO:92,EP:74,GUITAR:92,SAO:78,TRANH:84,RUNG:86,CELESTA:80};sk=[]
    lech=[52,64,78,50,70,58,64]
    for k,p in enumerate(ct):
        tr.append(mido.Message('program_change',channel=k,program=p));tr.append(mido.Message('control_change',channel=k,control=7,value={1:88,2:60,3:58}.get(k,am.get(p,84))));tr.append(mido.Message('control_change',channel=k,control=10,value=lech[k]));tr.append(mido.Message('control_change',channel=k,control=91,value={1:18,3:60}.get(k,72)));tr.append(mido.Message('control_change',channel=k,control=93,value=12))
    tr.append(mido.Message('program_change',channel=9,program=40 if b['trong']=='choi' else 0));tr.append(mido.Message('control_change',channel=9,control=7,value=74));tr.append(mido.Message('control_change',channel=9,control=91,value=50))
    for v in range(3):
        for t,k,p,d,vl in nk:
            if v==2 and t>8:continue
            a=int((t+v*D)*TPB);sk.append((a,1,mido.Message('note_on',channel=k,note=p,velocity=vl)));sk.append((a+int(d*TPB),0,mido.Message('note_off',channel=k,note=p)))
    # đạp ngân cho đàn đệm: nhả ở đầu mỗi ô nhịp
    if b['dan'] in(PIANO,EP):
        for i in range(int(D*2/b['phach'])+2):
            a=i*b['phach']*TPB;sk.append((a,0,mido.Message('control_change',channel=0,control=64,value=0)));sk.append((a+40,2,mido.Message('control_change',channel=0,control=64,value=90)))
    # sáo rung nhẹ
    for i,h in enumerate(b['hat']):
        if h[0]==SAO:sk.append((0,0,mido.Message('control_change',channel=4+i,control=1,value=22)))
    sk.sort(key=lambda x:(x[0],x[1]));c=0
    for a,_,x in sk:tr.append(x.copy(time=a-c));c=a
    m.save(f);return b,D*60/b['nhip']
def lam(ten,T):
    b,L=midi(ten,T/f'{ten}.mid')
    subprocess.run(['fluidsynth','-ni','-q','-r','44100','-g','0.7','-o','synth.reverb.room-size=0.72','-o','synth.reverb.damp=0.45','-o','synth.reverb.level=0.75','-o','synth.reverb.width=0.8','-F',str(T/f'{ten}.wav'),SF,str(T/f'{ten}.mid')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    a=L-.5;loc=f"atrim={a}:{a+L+1.2},asetpts=PTS-STARTPTS,highpass=f=38,equalizer=f=260:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1:g=-2.5,lowpass=f=9500,acompressor=threshold=-22dB:ratio=2:attack=30:release=300"
    do=subprocess.run(['ffmpeg','-hide_banner','-i',str(T/f'{ten}.wav'),'-af',loc+',loudnorm=I=-20:TP=-2:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(do[do.rindex('{'):do.rindex('}')+1]);tang=min(-20-float(j['input_i']),-1.5-float(j['input_tp']))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(T/f'{ten}.wav'),'-af',loc+f',volume={tang:.2f}dB','-ar','32000','-b:a','96k','-joint_stereo','1',str(G/f'am/nhac-{ten}.mp3')],check=True)
    return ten,dict(ten=b['ten'],L=round(L,4),muc=j['input_i'],tang=round(tang,1))
if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    T=pathlib.Path(sys.argv[1]);T.mkdir(parents=True,exist_ok=True);ds=sys.argv[2:] or list(BAN);f=G/'data/nhac.json';kq=json.loads(f.read_text()) if f.exists() else {}
    with ThreadPoolExecutor(4) as x:
        for t,v in x.map(lambda n:lam(n,T),ds):print(t,v);kq[t]=dict(ten=v['ten'],L=v['L'])
    f.write_text(json.dumps({t:kq[t] for t in BAN if t in kq},ensure_ascii=False))
