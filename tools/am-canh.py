#!/usr/bin/env python3
"""Tạo âm thanh nền cho bảy danh thắng, viết hoàn toàn bằng phép tính nên không vướng bản quyền.
Mỗi cảnh có hai tệp trong am/:
  <cảnh>-nen.mp3   nền chạy vòng (nước, gió, côn trùng), khép kín tuyệt đối nên không nghe thấy chỗ nối
  <cảnh>-doan.mp3  các câu nhạc và tiếng điểm xuyết xếp nối nhau, ứng dụng chọn ngẫu nhiên để không lặp
và bảng mốc thời gian data/am.json.
Chạy: python3 tools/am-canh.py [cảnh...]   (cần numpy, scipy, ffmpeg)"""
import json,os,subprocess,sys
import numpy as np
from scipy.signal import fftconvolve
FS=44100;GOC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');PI2=2*np.pi
db=lambda x:10**(x/20)

# ---------- tiếng ồn khép vòng và bộ lọc trên miền tần số ----------
class Nen:
    """Khung âm thanh khép vòng: mọi thứ tràn qua cuối sẽ quay về đầu."""
    def __init__(s,giay,hat):s.N=int(giay*FS)//2*2;s.R=np.random.default_rng(hat);s.b=np.zeros((2,s.N));s.f=np.fft.rfftfreq(s.N,1/FS)
    def on(s,hinh):  # ồn trắng nắn theo đường cong biên độ hinh(f), trả về độ lệch chuẩn bằng 1
        x=np.fft.rfft(s.R.standard_normal(s.N))*hinh(np.maximum(s.f,1));x[0]=0;y=np.fft.irfft(x,s.N);return y/(y.std()+1e-12)
    def cham(s,fc,mu=1.0):  # đường trôi chậm 0..1, khép vòng
        x=np.fft.rfft(s.R.standard_normal(s.N))*np.exp(-(s.f/fc)**2);x[0]=0;y=np.fft.irfft(x,s.N);y/=y.std()+1e-12;return (1/(1+np.exp(-1.5*y)))**mu
    def bo(s,ds,rong=.6):  # nhiều dải ồn cách nhau theo quãng, để đổi màu tiếng gió theo thời gian
        return[s.on(lambda f,c=c:np.exp(-(np.log2(f/c)/rong)**2)/np.sqrt(f)) for c in ds]
    def dat(s,x,t,pan=0,k=1):  # đặt một tiếng mono hoặc hai kênh vào thời điểm t
        i=int(t*FS)%s.N;n=x.shape[-1];ix=(np.arange(n)+i)%s.N
        if x.ndim==1:x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)])*1.414
        for c in(0,1):np.add.at(s.b[c],ix,x[c]*k)
    def cong(s,x,k):s.b+=k*x
    def vang(s,x,ir):  # vang khép vòng
        H=np.fft.rfft(ir,s.N,axis=-1);return np.fft.irfft(np.fft.rfft(x,axis=-1)*H,s.N,axis=-1)
def loc(x,hinh):
    n=x.shape[-1];m=int(2**np.ceil(np.log2(n+4096)));return np.fft.irfft(np.fft.rfft(x,m,axis=-1)*hinh(np.maximum(np.fft.rfftfreq(m,1/FS),1)),m,axis=-1)[...,:n]
thap=lambda c,b=2:lambda f:1/np.sqrt(1+(f/c)**(2*b))
cao=lambda c,b=2:lambda f:1/np.sqrt(1+(c/f)**(2*b))
dai=lambda a,b,p=2:lambda f:thap(b,p)(f)*cao(a,p)(f)
hong=lambda f:1/np.sqrt(f)
def vong(t60,t60c,hat,truoc=.018,sang=5000):
    """Đáp ứng vang hai kênh: dải trầm ngân t60 giây, dải cao tắt nhanh hơn."""
    R=np.random.default_rng(hat);n=int(FS*t60*1.15);t=np.arange(n)/FS;o=np.zeros((2,n))
    for c,ti in((180,t60*.8),(450,t60),(1100,t60*.9),(2500,(t60+t60c)/2),(sang,t60c)):
        x=R.standard_normal((2,n));o+=loc(x,lambda f:np.exp(-(np.log2(f/c)/.75)**2))*np.exp(-6.91*t/ti)*(1 if c<2000 else .6)
    a=np.minimum(1,t/.03);o*=a;p=int(truoc*FS);o=np.pad(o,((0,0),(p,0)));return o/np.sqrt((o**2).sum(1).mean())
def do_to(x,cua=.4):  # độ to lớn nhất trong một cửa sổ ngắn, xấp xỉ LUFS
    x=np.atleast_2d(x);y=loc(x,lambda f:cao(60,2)(f)*(1+.585*f**2/(f**2+1500**2)));m=(y**2).sum(0);w=int(cua*FS);c=np.cumsum(np.concatenate([[0],m]));return -.7+10*np.log10((c[w:]-c[:-w]).max()/w+1e-12)
def bao(n,vao,ra):e=np.ones(n);a=int(vao*FS);b=int(ra*FS);e[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2;e[n-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2;return e

# ---------- nước, gió, sóng ----------
def giot(R,f,cuong=1.):  # một bọt nước: cao độ hơi vút lên rồi tắt
    d=.13*f/3+.0072*(f/3)**1.5;d*=.55;n=int(min(.16,5/d)*FS);t=np.arange(n)/FS;return cuong*np.sin(PI2*f*(t+.5*R.uniform(.02,.12)*d*t*t))*np.exp(-d*t)*np.minimum(1,t/.0012)
def vo(R,to=1.):  # một lượt sóng nhỏ vỗ vào bờ hoặc mạn thuyền
    n=int(1.5*FS);t=np.arange(n)/FS;x=np.zeros(n);w=R.standard_normal(n);e=(t/.22)**2*np.exp(2*(1-t/.22));x+=loc(w,dai(190,620,2))*e*.55+loc(w,dai(700,1900,2))*(t/.34)**2*np.exp(2*(1-t/.34))*.10
    for _ in range(int(R.uniform(10,26)*to)):
        u=abs(R.normal(.34,.2));f=np.exp(R.normal(np.log(640),.42));g=giot(R,np.clip(f,260,2000),R.uniform(.05,.3)*(420/f)**.5);i=int(u*FS)
        if i+len(g)<n:x[i:i+len(g)]+=g
    return x
def song_song(s,k=1.,day=1.5,sau=360):  # mặt sông: dòng chảy trầm và những lượt vỗ thưa
    for c in(0,1):
        a=s.on(lambda f:hong(f)*dai(110,sau,1.4)(f));b=s.on(lambda f:hong(f)*dai(380,1500,1.5)(f));s.b[c]+=k*(a*.022*(.6+.5*s.cham(.12))+b*.0125*(.35+.9*s.cham(.35,1.3)))
    t=0
    while t<s.N/FS:s.dat(vo(s.R,1),t,s.R.uniform(-.8,.8),k*.075*s.R.uniform(.4,1));t+=s.R.gamma(3,day/3)+.25
def gio(s,k=1.,thong=.0,cs=(160,260,420,680,1100)):  # gió thổi từng cơn; thong > 0 là tiếng rì rào lá thông, lá tre
    for c in(0,1):
        con=.36+.42*s.cham(.06,1.1)+.22*s.cham(.2);
        for i,(x,f) in enumerate(zip(s.bo(cs),cs)):s.b[c]+=k*.022*x*(.18+con**(1+.45*i)*1.25)*(300/f)**.12
        if thong:
            l=s.on(lambda f:hong(f)*dai(1300,4200,1.6)(f));s.b[c]+=k*thong*.020*l*con**1.5*(.75+.5*s.cham(3.))
def bien(s,k=1.):  # sóng biển vỗ ghềnh đá: dâng, vỡ, rút
    for c in(0,1):s.b[c]+=k*.018*s.on(lambda f:hong(f)*dai(90,520,1.3)(f))*(.6+.6*s.cham(.09))
    L=s.N/FS;n=round(L/7.5);
    for j in range(n):
        t0=(j+s.R.uniform(-.17,.17))*L/n;m=int(11*FS);t=np.arange(m)/FS;p=s.R.uniform(-.55,.55);to=s.R.uniform(.55,1);v=s.R.uniform(2.6,3.4);x=np.zeros((2,m))
        for c in(0,1):
            w=s.R.standard_normal(m);e1=np.exp(-((t-v)/1.5)**2)*(t<v)+np.exp(-((t-v)/1.9))*(t>=v);e2=np.where(t<v,np.exp(-((t-v)/.55)**2),np.exp(-(t-v)/1.25));e3=np.where(t<v+.7,np.exp(-((t-v-.7)/.6)**2),np.exp(-(t-v-.7)/2.3))
            x[c]=loc(w,lambda f:hong(f)*dai(85,360,1.4)(f)*14)*e1*.7+loc(w,lambda f:hong(f)*dai(300,2100,1.3)(f)*14)*e2*1.15
            bot=s.R.standard_normal(m)*(s.R.random(m)<.05)*3;x[c]+=loc(bot,dai(1400,5000,1.5))*e3*.22
        x*=bao(m,.4,2.5);g=np.array([np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)])[:,None]*1.414;s.dat(x*g,t0,0,k*.062*to)

# ---------- côn trùng, chim ----------
def de(s,f,nhip,xung,k,pan,xa=2800):  # dế: mỗi tiếng gáy gồm vài xung ngắn
    t=s.R.uniform(0,nhip);n1=int(.017*FS);u=np.arange(n1)/FS;en=s.cham(.05,1.)
    while t<s.N/FS:
        for j in range(xung):
            x=np.sin(PI2*f*s.R.uniform(.998,1.002)*u)*np.sin(np.pi*np.arange(n1)/n1)**2;i=int((t+j*.031)*FS)%s.N;s.dat(x,t+j*.031,pan,k*(.35+.75*j/xung)*(.35+.65*en[i]))
        t+=nhip*s.R.uniform(.93,1.09)
        if s.R.random()<.05:t+=s.R.uniform(1,3.5)
def ri(s,f,nhip,k,pan):  # dế rỉ rả: ngân liên tục, lên xuống rất chậm
    t=np.arange(s.N)/FS;L=s.N/FS;f=round(f*L)/L;nhip=round(nhip*L)/L;am=np.maximum(0,np.sin(PI2*nhip*t))**1.5;x=np.sin(PI2*f*t+.6*np.sin(PI2*round(.8*L)/L*t))*am*(.15+.85*s.cham(.05,1.6));s.b+=k*np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)])
def ve(s,k,f=3500):  # ve sầu xa trong rừng: ồn hẹp dải, dâng rồi lắng
    L=s.N/FS;t=np.arange(s.N)/FS
    for c in(0,1):
        x=s.on(lambda q:np.exp(-(np.log2(q/f)/.34)**2));r=round(s.R.uniform(88,104)*L)/L;s.b[c]+=k*x*(.6+.4*np.sin(PI2*r*t))*s.cham(.045,2.4)
def hot(R,net,k=1.):  # tiếng hót: chuỗi nốt (tần số đầu, tần số cuối, độ dài, nghỉ, độ rung)
    o=[];
    for a,b,d,ng,ru in net:
        n=int(d*FS);t=np.arange(n)/n;f=a*(b/a)**(t**.8)*(1+ru*np.sin(PI2*28*t*d));ph=PI2*np.cumsum(f)/FS;e=np.sin(np.pi*np.clip(t,0,1)**.6)**1.3;o+=[(np.sin(ph)+.10*np.sin(2*ph)+.03*np.sin(3*ph))*e*R.uniform(.75,1),np.zeros(int(ng*FS))]
    return k*np.concatenate(o)
def chao_mao(R):q=R.uniform(.93,1.06);return hot(R,[(2050*q,2350*q,.10,.05,0),(2500*q,2150*q,.13,.06,0),(1900*q,2450*q,.12,.05,0),(2300*q,1750*q,.24,.02,.004)][:R.integers(3,5)])
def chich_choe(R):q=R.uniform(.92,1.05);return hot(R,[(R.uniform(1900,3000)*q,R.uniform(1900,3000)*q,R.uniform(.09,.26),R.uniform(.04,.12),R.choice([0,0,.012])) for _ in range(R.integers(4,8))])
def cu_gay(R):  # cu gáy: cúc cù cu, trầm và ấm
    q=R.uniform(.95,1.05);o=[]
    for d,ng,f in((.20,.10,560),(.46,.16,615),(.30,.42,570))*2:
        n=int(d*FS);t=np.arange(n)/n;fr=f*q*(1+.05*np.sin(np.pi*t)-.02*t);ph=PI2*np.cumsum(fr)/FS;e=np.sin(np.pi*t**.75)**1.1*(1+.16*np.sin(PI2*24*t*d));o+=[(np.sin(ph)+.22*np.sin(2*ph)+.05*np.sin(3*ph))*e,np.zeros(int(ng*FS))]
    return np.concatenate(o)
def bim_bip(R):  # bìm bịp: chuỗi tiếng trầm đi xuống rồi dồn lại
    o=[];f=430.
    for i in range(13):
        n=int(.15*FS);t=np.arange(n)/n;ph=PI2*np.cumsum(f*(1.04-.08*t))/FS;o+=[(np.sin(ph)+.18*np.sin(2*ph))*np.sin(np.pi*t**.55)**1.4*(.5+.5*np.sin(np.pi*(i+1)/14)),np.zeros(int((.24-.010*i)*FS))];f*=.965 if i<8 else 1.012
    return np.concatenate(o)

# ---------- chuông, tàu, mái chèo ----------
def chuong(f0,dai_,bo_,R,mem=.02,sang=1.):  # bo_: (tỉ số, biên độ, thời gian ngân)
    n=int(dai_*FS);t=np.arange(n)/FS;x=np.zeros(n)
    for r,a,t60 in bo_:
        if f0*r>9000:continue
        d=R.uniform(.25,.7)*(r**.3);x+=a*(np.sin(PI2*f0*r*t+R.uniform(0,6))+.55*np.sin(PI2*(f0*r+d)*t+R.uniform(0,6)))*np.exp(-6.91*t/t60)*(1 if r<3 else sang)
    return x*np.minimum(1,t/mem)*bao(n,.001,min(3,dai_/3))
DAI_HONG=[(1,1,19),(1.52,.13,9),(2.01,.62,13),(2.74,.30,8),(3.48,.18,5.5),(4.26,.12,4),(5.3,.075,2.6),(6.6,.04,1.6),(8.1,.025,1.)]
CHUONG_CHUA=[(1,.8,9),(2.0,.7,7),(2.76,.32,4.5),(3.9,.16,3),(5.4,.08,1.8),(7.1,.04,1.)]
ONG=[(1,1,3.6),(2.756,.33,1.7),(5.404,.10,.7)]
def chuong_gio(R):  # chuông gió ống trúc đồng: vài tiếng chạm ngẫu nhiên theo ngũ cung
    n=int(6.5*FS);x=np.zeros(n);t=0
    for i in range(R.integers(5,9)):
        y=chuong(float(R.choice([1174.7,1318.5,1568,1760,2093])),3.4,ONG,R,.003,.6)*R.uniform(.3,1);i0=int(t*FS);m=min(len(y),n-i0);x[i0:i0+m]+=y[:m];t+=R.gamma(2,.17)+.06
    return x*bao(n,.001,1.5)
def cheo(R):  # mái chèo khua: gạt nước, rồi giọt rơi từ mái chèo
    n=int(3.4*FS);t=np.arange(n)/FS;w=R.standard_normal(n);x=loc(w,dai(220,900,1.6))*(t/.3)**2*np.exp(2*(1-t/.3))*.7
    for _ in range(34):
        g=giot(R,np.clip(np.exp(R.normal(np.log(560),.4)),240,1700),R.uniform(.1,.5));i=int(abs(R.normal(.4,.22))*FS);x[i:i+len(g)]+=g
    u=1.05
    for _ in range(11):
        g=giot(R,R.uniform(800,1900),R.uniform(.06,.24)*np.exp(-(u-1)*.9));i=int(u*FS)
        if i+len(g)<n:x[i:i+len(g)]+=g
        u+=R.uniform(.06,.3)
    return x*bao(n,.01,.6)
def tau_hoa(R):  # tàu chạy xa trên sườn núi: nhịp bánh qua mối ray, một hồi còi rất mờ
    L=22;n=L*FS;t=np.arange(n)/FS;e=np.exp(-((t-11)/4.6)**2);x=loc(R.standard_normal(n),lambda f:hong(f)*dai(45,260,1.5)(f)*12)*.30*(1+.25*np.sin(PI2*1.55*t));m=int(.12*FS);u=np.arange(m)/FS;tt=.3
    while tt<L-.6:
        for d,a in((0,1),(.105,.72),(.40,.9),(.505,.62)):
            i=int((tt+d)*FS);g=(np.sin(PI2*92*u)*.8+np.sin(PI2*171*u)*.4+loc(R.standard_normal(m),dai(180,700))*.5)*np.exp(-u/.026)*a
            if i+m<n:x[i:i+m]+=g*.6
        tt+=1.29
    x=loc(x*e,thap(520,1.6))
    c=np.zeros(n);
    for a,d in((4.2,1.5),(6.2,2.4)):
        i=int(a*FS);m=int(d*FS);u=np.arange(m)/FS;h=sum(np.sin(PI2*f*u+.02*np.sin(PI2*5*u))*g for f,g in((311,1),(370,.8),(466,.55),(622,.25),(740,.15)));c[i:i+m]+=h*bao(m,.18,.55)
    return x+loc(c,thap(800,1.5))*.055
def coi_thuyen(R):
    n=int(5*FS);t=np.arange(n)/FS;h=sum(np.sin(PI2*f*t)*g for f,g in((116.5,1),(233.4,.6),(349,.3),(466,.12)));return loc(h,thap(420,1.5))*bao(n,.5,1.8)
def sao_dieu(R):  # sáo diều: hai ống sáo trúc trên cánh diều, ngân đều và rung theo gió
    n=int(17*FS);t=np.arange(n)/FS;x=np.zeros(n)
    for f,a in((293.7,1),(440,.62),(587.3,.22)):
        g=np.interp(t,np.arange(0,18,.45),R.normal(0,1,40));ph=PI2*np.cumsum(f*(1+.006*g+.0025*np.sin(PI2*5.2*t)))/FS;x+=a*(np.sin(ph)+.2*np.sin(2*ph)+.12*np.sin(3*ph))*(.72+.18*np.interp(t,np.arange(0,18,.6),R.normal(0,1,30)))
    return (x+loc(R.standard_normal(n),dai(280,900))*.18)*bao(n,4.5,5.5)

# ---------- nhạc cụ ----------
def duong_cao(n,uon,rung):  # đường cao độ tính bằng cent: uốn (nhấn) rồi rung
    t=np.arange(n)/FS;c=np.interp(t,[a for a,_ in uon],[b for _,b in uon]) if uon else np.zeros(n)
    c=np.convolve(np.pad(c,(400,400),'edge'),np.hanning(801)/np.hanning(801).sum(),'valid')
    if rung:nh,do,luc=rung;c=c+do*np.sin(PI2*nh*np.maximum(0,t-luc)*(1+.03*np.sin(t*2)))*np.clip((t-luc)/.35,0,1)*np.exp(-np.maximum(0,t-luc)/2.4)
    return c
def day(R,f0,d,luc=1.,uon=None,rung=None,T0=3.4,gay=.13,toi=2600.,doc=1.05,B=7e-5,mong=.05):
    """Dây gảy bằng tổng các họa âm: hai phương rung lệch nhau chút ít nên tiếng ngân sống động."""
    n=int(d*FS);t=np.arange(n)/FS;ph=PI2*np.cumsum(f0*2**(duong_cao(n,uon,rung)/1200))/FS;x=np.zeros(n);T=T0*(300/f0)**.45
    for k in range(1,60):
        q=k*np.sqrt(1+B*k*k);f=f0*q
        if f>9500:break
        a=abs(np.sin(k*np.pi*gay))/k**doc*np.exp(-f/(toi*(.55+.6*luc)));
        if a<2e-4:continue
        tk=T/(1+(f/1500)**1.15);p=R.uniform(0,PI2);x+=a*(.66*np.exp(-6.91*t/(tk*.42))*np.sin(ph*q+p)+.34*np.exp(-6.91*t/tk)*np.sin(ph*q*(1+3.2e-4)+p))
    m=int(.03*FS);u=np.arange(m)/FS;x*=np.minimum(1,t/.0022);x[:m]+=loc(R.standard_normal(m),dai(900,4200))*np.exp(-u/.0055)*mong*luc
    return x*luc*bao(n,.0005,min(.5,d/3))
tranh=lambda R,f,d,l,u,r:day(R,f,d,l,u,r)
nguyet=lambda R,f,d,l,u,r:day(R,f/2,min(d,2.6),l,u,r,T0=1.9,gay=.21,toi=1500,doc=1.15,B=4e-5,mong=.09)*1.15
def bau(R,f0,d,luc,uon,rung):  # đàn bầu: gảy bồi âm, tiếng gần như hình sin, uốn bằng vòi đàn
    n=int(d*FS);t=np.arange(n)/FS;ph=PI2*np.cumsum(f0*2**(duong_cao(n,uon,rung)/1200))/FS;x=sum(a*np.sin(k*ph+p)*np.exp(-6.91*t/(5.2/(1+.35*(k-1)))) for k,a,p in((1,1,0),(2,.34,.4),(3,.15,1),(4,.07,2),(5,.035,.3),(6,.015,1.2)));return x*np.minimum(1,t/.007)*luc*bao(n,.001,min(.7,d/3))
def sao(R,f0,d,luc,uon,rung):  # sáo trúc: họa âm mềm cộng hơi thổi
    d=d*1.04;n=int(d*FS);t=np.arange(n)/FS;u=list(uon or[(0,0)]);u=[(0,u[0][1]-35),(.07,u[0][1])]+[(a+.07,b) for a,b in u[1:]];ph=PI2*np.cumsum(f0*2**(duong_cao(n,u,rung)/1200))/FS
    hoi=1+.07*np.sin(PI2*4.8*t)*np.clip((t-.4)/.5,0,1);x=sum(a*np.sin(k*ph+p) for k,a,p in((1,1,0),(2,.36,.5),(3,.20,1.1),(4,.07,2.),(5,.035,.2)))
    w=R.standard_normal(n);h=loc(w,lambda f:sum(g*np.exp(-((f-k*f0)/(f0*.09))**2) for k,g in((1,1),(2,.8),(3,.5)))+.05*dai(1200,5200)(f))
    return (x*hoi+h*1.1*(.35+.9*np.exp(-t/.08)))*luc*bao(n,.085,min(.28,d*.35))
DAN={'t':tranh,'n':nguyet,'b':bau,'s':sao}
# thang âm (cent so với bậc hò): Bắc sáng và khoan thai; Nam man mác, bậc xang hơi già, bậc xự và cống hơi non
THANG={'bac':[0,200,498,702,900],'nam':[0,182,520,702,884],'xuan':[0,294,498,702,996]}
def cau(R,chu,dan,ho,thang,nhip):
    """chu: các nốt cách nhau bởi dấu cách. Số là bậc (5 là hò quãng trên). Đuôi: '.' nửa phách, '-' hai phách, '=' ba phách rưỡi.
    r rung, n nhấn từ dưới lên, v vuốt xuống, l láy nốt trên, c song thanh (hai quãng tám), a ngón á lướt dây."""
    TH=THANG[thang];cao_=lambda b:TH[b%5]+1200*(b//5);o=np.zeros(int(26*FS));t=.02;g=DAN[dan];cuoi=0
    ds=chu.split()
    for j,w in enumerate(ds):
        s=w.lstrip('a');a=len(w)-len(s);so='';
        while s and(s[0].isdigit()or(s[0]=='-'and not so)):so+=s[0];s=s[1:]
        ph={'.':.5,'-':2,'=':3.4}.get(next((x for x in s if x in'.-='),''),1)*nhip*R.uniform(.96,1.05)
        if s.startswith('x')or not so:t+=ph;continue
        b=int(so);f=ho*2**(cao_(b)/1200);l=R.uniform(.62,.82)*(1.12 if j==0 or ph>nhip*1.5 else 1)
        if a and dan in'tn':
            for i in range(7,0,-1):
                y=g(R,ho*2**(cao_(b+i)/1200),1.5,.22+.03*(7-i),None,None);i0=int(t*FS);o[i0:i0+len(y)]+=y;t+=.062+.006*(7-i)
        duoi=ph+(2.6 if dan=='t'else 1.4 if dan=='n'else .55 if dan=='b'else .03);u=[(0,0)]
        if'n'in s:u=[(0,-(cao_(b)-cao_(b-1))*.92),(.05,-(cao_(b)-cao_(b-1))*.9),(.26,0)]
        if'v'in s:u=[*u,(max(.3,ph*.62),0),(max(.5,ph*.98),-(cao_(b)-cao_(b-1)))]
        if'l'in s:u=[(0,0),(.09,0),(.13,cao_(b+1)-cao_(b)),(.21,cao_(b+1)-cao_(b)),(.27,0)]
        ru=(5.1 if dan!='b'else 5.6,{'t':26,'n':18,'b':34,'s':15}[dan],.22 if dan!='s'else .45) if'r'in s else((4.8,8,.5) if dan=='s'and ph>1 else None)
        y=g(R,f,duoi,l,u,ru);i0=int(t*FS);o[i0:i0+len(y)]+=y;cuoi=max(cuoi,i0+len(y))
        if'c'in s:y=g(R,f/2,duoi,l*.7,u,ru);o[i0+int(.012*FS):i0+int(.012*FS)+len(y)]+=y
        t+=ph
    return o[:cuoi]
THAN={'t':lambda f:1+.5*np.exp(-((f-290)/90)**2)+.35*np.exp(-((f-620)/140)**2)+.15*np.exp(-((f-1500)/500)**2),'n':lambda f:1+.7*np.exp(-((f-240)/80)**2)+.3*np.exp(-((f-900)/250)**2),'b':lambda f:1+.3*np.exp(-((f-400)/200)**2),'s':lambda f:np.ones_like(f)}

# ---------- bảy cảnh ----------
D4,E4,F4,G4,A4,C5=293.66,329.63,349.23,392.,440.,523.25
def c_hoian(s):
    song_song(s,1.05,1.45);gio(s,.35,.5);de(s,4050,.62,3,.0050,-.6);de(s,3720,.84,4,.0040,.7);ri(s,3150,38,.0024,.2)
def c_caurong(s):
    song_song(s,.95,2.1,300)
    for c in(0,1):s.b[c]+=.020*s.on(lambda f:hong(f)*dai(40,190,1.5)(f))*(.6+.5*s.cham(.06))  # phố xa
    for _ in range(7):  # xe chạy trên cầu
        L=s.R.uniform(5,8);n=int(L*FS);t=np.arange(n)/n;x=loc(s.R.standard_normal(n),lambda f:hong(f)*dai(140,780,1.5)(f)*14)*np.sin(np.pi*t)**2.4;p=np.linspace(-.7,.7,n)*s.R.choice([-1,1]);s.dat(np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)]),s.R.uniform(0,s.N/FS),0,.011*s.R.uniform(.5,1))
    gio(s,.45);ri(s,3300,34,.0015,-.5)
def c_bana(s):
    gio(s,1.15,.9,(130,220,360,580,950));k=Nen(s.N/FS,77);
    for _ in range(9):k.dat(s.R.choice([chao_mao,chich_choe])(s.R),s.R.uniform(0,s.N/FS),s.R.uniform(-.9,.9),.0042*s.R.uniform(.5,1))
    s.cong(k.b*.3+k.vang(k.b,vong(2.6,.9,5))*.8,1)
def c_haivan(s):bien(s,1.);gio(s,.45,.5);ve(s,.0016,3600)
def c_ngomon(s):
    gio(s,.75,.65);ve(s,.0030,3700);k=Nen(s.N/FS,78)
    for _ in range(26):k.dat(hot(s.R,[(s.R.uniform(3000,3500),s.R.uniform(2500,2900),.06,.10,0)]*s.R.integers(1,4)),s.R.uniform(0,s.N/FS),s.R.uniform(-.8,.8),.0026*s.R.uniform(.4,1))
    for _ in range(4):k.dat(chao_mao(s.R),s.R.uniform(0,s.N/FS),s.R.uniform(-.8,.8),.0040)
    s.cong(loc(k.b,thap(4200))*.5+k.vang(k.b,vong(1.3,.5,6))*.5,1);song_song(s,.22,3.2)
def c_truongtien(s):
    song_song(s,1.,1.9,330);gio(s,.45,.35);de(s,3880,.74,3,.0040,.6);ri(s,2980,31,.0026,-.4);ri(s,3420,42,.0013,.7)
def c_thienmu(s):
    gio(s,.55,1.15);song_song(s,.5,2.3);k=Nen(s.N/FS,79)
    for _ in range(13):k.dat(s.R.choice([chich_choe,chich_choe,chao_mao])(s.R),s.R.uniform(0,s.N/FS),s.R.uniform(-.9,.9),.0046*s.R.uniform(.4,1))
    s.cong(k.b*.4+k.vang(k.b,vong(1.8,.7,7))*.7,1)
T_=lambda f,k:lambda R:(f(R),k)  # k: độ to đích (LUFS)
CANH={
 'hoian':dict(hat=11,nen=c_hoian,vang=(2.6,1.),nhac=[('b',D4,'nam',.74,'0-n 2 3-r 4. 3. 2=r'),('t',D4,'nam',.66,'a5-r 4 3 2-n 0. 1. 2=r'),('s',D4*2,'xuan',.8,'0- 1. 2. 3=r 2 1 0=r'),('t',D4,'nam',.68,'3c 4. 5. 3-r 2n 1 0=rc'),('b',D4,'nam',.78,'5-v 4 3-r 2n 3. 2. 0=r'),('t',D4,'xuan',.64,'0 1. 2. 3-r 4 3. 2. 1n 0=r'),('b',D4,'xuan',.76,'3-n 4 5-l 4. 3. 2=r')],
   diem=[T_(cheo,-29),T_(cheo,-31),T_(chuong_gio,-34)]),
 'caurong':dict(hat=22,nen=c_caurong,vang=(2.4,.9),nhac=[('t',E4,'bac',.60,'0 1. 2. 3-r 5 4. 3. 2=r'),('b',E4,'bac',.72,'2-n 3 5-r 4. 3. 2=r'),('t',E4,'bac',.62,'a7-r 5 4 3- 2. 3. 5=rc'),('s',E4*2,'bac',.76,'3-r 2. 1. 0- 1 2=r'),('t',E4,'bac',.6,'5c 4. 3. 2-r 1. 2. 3 0=rc'),('b',E4,'bac',.74,'5-l 4 3-r 1n 2=r')],
   diem=[T_(coi_thuyen,-34),T_(chuong_gio,-36)]),
 'bana':dict(hat=33,nen=c_bana,vang=(4.2,1.4),nhac=[('s',D4*2,'bac',.86,'0=r 1. 2. 3=r 2 1- 0=r'),('s',D4*2,'bac',.84,'5-r 4. 3. 2=r 3 2. 1. 0=r'),('s',D4*2,'xuan',.88,'3=r 4. 3. 2- 1n 0=r'),('t',D4,'bac',.72,'a5=r 3. 4. 5- 7=r'),('s',D4*2,'bac',.84,'2-l 3 4. 3. 2=r 1 0=r'),('t',D4,'bac',.74,'0c 2. 3. 5=r 4 3=r')],
   diem=[T_(chao_mao,-33),T_(chich_choe,-34),T_(chuong_gio,-33),T_(lambda R:chuong(261.6,11,CHUONG_CHUA,R,.006,.7),-31)]),
 'haivan':dict(hat=44,nen=c_haivan,vang=(3.,1.),nhac=[('t',G4*.75,'bac',.68,'0c 2. 3. 5-r 4 3=r'),('s',G4*1.5,'xuan',.84,'3=r 2. 1. 0- 1 2=r'),('t',G4*.75,'nam',.7,'a5=r 4 3-n 2 0=r'),('b',G4*.75,'nam',.78,'0-n 2 3=r 4. 3. 2=r'),('t',G4*.75,'xuan',.68,'5-r 4. 3. 2-n 1 0=rc'),('s',G4*1.5,'bac',.86,'0- 1. 2. 3=r 1 0=r')],
   diem=[T_(tau_hoa,-28),T_(bim_bip,-32),T_(chao_mao,-34)]),
 'ngomon':dict(hat=55,nen=c_ngomon,vang=(2.,.8),nhac=[('n',F4,'bac',.56,'0 1. 2. 3-r 2 3. 5. 4 3-r'),('t',F4,'bac',.58,'a5-c 4. 3. 2-r 3 5. 4. 3=rc'),('n',F4,'nam',.6,'5 4. 3. 2-r 1n 2. 1. 0-r'),('t',F4,'nam',.62,'3-r 4. 5. 4 3 2n 0=rc'),('b',F4,'nam',.72,'2-n 3 5-r 4. 3. 2=r'),('n',F4,'bac',.56,'3. 2. 3 5-r 7. 5. 4 3-r'),('t',F4,'bac',.6,'0c 1. 2. 3 5-r 4. 3. 2=r')],
   diem=[T_(sao_dieu,-32),T_(cu_gay,-32),T_(sao_dieu,-33),T_(chao_mao,-35)]),
 'truongtien':dict(hat=66,nen=c_truongtien,vang=(3.,1.),nhac=[('b',C5/2*1.0595,'nam',.8,'0-n 2 3-r 4v 3. 2. 0=r'),('t',C5/2*1.0595,'nam',.72,'a5-r 4. 3. 2=n 1 0=rc'),('b',C5/2*1.0595,'nam',.82,'3-r 5-v 4 3-r 2n 1. 0. 0=r'),('t',C5/2*1.0595,'nam',.7,'0c 1. 2n 3-r 4. 3. 2 0=r'),('s',C5*1.0595,'nam',.86,'3=r 4. 3. 2-n 1 0=r'),('t',C5/2*1.0595,'nam',.72,'7-r 5 4. 3. 2-r 3n 2=rc'),('b',C5/2*1.0595,'nam',.8,'5-l 4. 3. 2=r 1n 2 0=r')],
   diem=[T_(cheo,-29),T_(cheo,-31)]),
 'thienmu':dict(hat=77,nen=c_thienmu,vang=(3.4,1.2),nhac=[('s',C5*.9439*1.,'nam',.9,'0=r 2 3=r 4. 3. 2=r'),('b',C5/2*.9439,'nam',.82,'3-n 4 5=r 4. 3. 2=r'),('s',C5*.9439,'bac',.88,'5-r 4 3=r 2. 1. 0=r'),('t',C5/2*.9439,'bac',.76,'a5=r 3 2- 0=rc'),('s',C5*.9439,'nam',.9,'2-n 3 2. 1. 0=r')],
   diem=[T_(lambda R:chuong(123.5,21,DAI_HONG,R,.012,.8),-25),T_(cu_gay,-32),T_(chich_choe,-34),T_(cu_gay,-33)])}
KB={'t':-24.5,'n':-25,'b':-25,'s':-27}  # độ to đích của từng nhạc cụ, nền ở mức -28
TEN=['hoian','caurong','bana','haivan','ngomon','truongtien','thienmu']
def ghi(x,ten,q,cat):
    x=np.clip(x,-1,1);p=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(FS),'-ac','2','-i','-','-c:a','libmp3lame','-q:a',str(q),'-cutoff',str(cat),'-map_metadata','-1',os.path.join(GOC,'am',ten)],input=x.T.astype('<f4').tobytes(),check=True)
def lam(ten):
    c=CANH[ten];s=Nen(46,c['hat']);c['nen'](s);b=loc(np.concatenate([s.b]*2,1),lambda f:cao(75,2)(f)*thap(7500,1.5)(f))[:,s.N:] # bỏ phần quá trầm, dịu phần cao
    muc=db(-28.5-do_to(b,20));b=np.tanh(b*muc*1.0/.6)*.6 if np.abs(b*muc).max()>.5 else b*muc
    ghi(np.concatenate([b,b[:,:int(1.2*FS)]],1),ten+'-nen.mp3',5,9000)
    R=np.random.default_rng(c['hat']+1000);ir=vong(*c['vang'],c['hat']);o=[];moc=[];t=.1;o.append(np.zeros((2,int(.1*FS))))
    def them(x,kho,uot,loai,duoi,dich):
        nonlocal t
        x=np.pad(x,(0,int(duoi*FS)));p=R.uniform(-.35,.35) if loai==0 else R.uniform(-.7,.7);y=np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)])*kho+np.stack([fftconvolve(x,ir[k])[:len(x)] for k in(0,1)])*uot;y=loc(y,thap(6500,1.5));y*=db(dich-do_to(y));d=np.abs(y).max();y=np.tanh(y/.42)*.42 if d>.42 else y
        e=np.sqrt(np.convolve((y**2).sum(0),np.ones(2205)/2205,'same'));dinh=np.abs(y).max();het=len(e)-np.argmax(e[::-1]>.0011);y=y[:,:het]*bao(het,.004,min(.9,het/FS/3));moc.append([round(t,3),round(t+het/FS,3),loai]);o.append(y);o.append(np.zeros((2,int(.12*FS))));t+=het/FS+int(.12*FS)/FS
    for dan,ho,th,nh,chu in c['nhac']:
        x=loc(cau(R,chu,dan,ho,th,nh),THAN[dan]);x/=np.abs(x).max();them(x,.75,.55,0,2.2,KB[dan])
    for f in c['diem']:x,k=f(R);x=x/np.abs(x).max();them(x,.55,.75,1,2.6,k)
    d=np.concatenate(o,1);ghi(d,ten+'-doan.mp3',5,9000);return ten,dict(L=round(s.N/FS,4),d=moc),np.abs(b).max(),np.abs(d).max()
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    os.makedirs(os.path.join(GOC,'am'),exist_ok=True);f=os.path.join(GOC,'data','am.json');J=json.load(open(f)) if os.path.exists(f) else {}
    with ProcessPoolExecutor(4) as p:
        for ten,m,a,b in p.map(lam,sys.argv[1:] or TEN):J[ten]=m;print(ten,'nền đỉnh %.3f'%a,'đoạn đỉnh %.3f'%b,'dài %.0f giây'%m['d'][-1][1],len(m['d']),'đoạn')
    json.dump({k:J[k] for k in TEN if k in J},open(f,'w'),separators=(',',':'))
