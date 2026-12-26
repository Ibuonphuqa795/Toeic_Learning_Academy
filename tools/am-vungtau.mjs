// Âm thanh ga Vũng Tàu, viết hoàn toàn bằng phép tính nên không vướng bản quyền. Chạy trên macOS: node tools/am-vungtau.mjs [thư mục nghe thử wav]
//   am/vungtau-nen.m4a   nền chạy vòng: sóng Bãi Sau dâng, vỡ, rút trên cát, gió, lá dừa, tiếng người xa xa
//   am/vungtau-doan.m4a  câu đàn điệu miền Nam và tiếng điểm xuyết (hải âu, chuông xe kem, ghe máy, còi tàu)
//   am/nhac-vungtau.m4a  bản nhạc "Nắng Bãi Sau"
// Mốc thời gian ghi thêm vào data/am.json và data/nhac.json. Mã hóa AAC bằng afconvert có sẵn trong máy Mac.
import {writeFileSync,readFileSync,mkdtempSync,rmSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {join,dirname} from 'node:path';import {tmpdir} from 'node:os';import {fileURLToPath} from 'node:url';
const G=join(dirname(fileURLToPath(import.meta.url)),'..'),NGHE=process.argv[2],{PI,sin,cos,exp,sqrt,abs,min,max,floor,log2,log,pow,random}=Math,TAU=2*PI;
let FS=24000;
const ngau=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let R=ngau(88);const U=(a,b)=>a+(b-a)*R(),chuan=(m=0,s=1)=>m+s*sqrt(-2*log(R()+1e-12))*cos(TAU*R()),on=n=>{const x=new Float64Array(n);for(let i=0;i<n;i++)x[i]=chuan();return x},db=x=>10**(x/20);

/* ---------- biến đổi Fourier và bộ lọc theo đường cong biên độ ---------- */
function fft(re,im,ng){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  for(let L=2;L<=n;L<<=1){const h=L>>1,c=new Float64Array(h),s=new Float64Array(h);for(let k=0;k<h;k++){c[k]=cos(TAU*k/L);s[k]=(ng?1:-1)*sin(TAU*k/L)}
    for(let i=0;i<n;i+=L)for(let k=0;k<h;k++){const a=i+k,b=a+h,x=re[b]*c[k]-im[b]*s[k],y=re[b]*s[k]+im[b]*c[k];re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y}}
  if(ng)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
const mu2=n=>1<<Math.ceil(log2(n));
// vong: coi x là khép vòng (độ dài phải là lũy thừa của 2)
function loc(x,h,vong){const n=vong?x.length:mu2(x.length+2048),re=new Float64Array(n),im=new Float64Array(n);re.set(x);fft(re,im);for(let i=0;i<=n/2;i++){const g=h(max(1,i*FS/n));re[i]*=g;im[i]*=g;if(i&&i<n/2){re[n-i]*=g;im[n-i]*=g}}fft(re,im,1);return re.subarray(0,x.length)}
const thap=(c,b=2)=>f=>1/sqrt(1+(f/c)**(2*b)),cao=(c,b=2)=>f=>1/sqrt(1+(c/f)**(2*b)),dai=(a,b,p=2)=>f=>thap(b,p)(f)*cao(a,p)(f),hong=f=>1/sqrt(f);
const chuanHoa=x=>{let s=0;for(const v of x)s+=v*v;s=sqrt(s/x.length)+1e-12;for(let i=0;i<x.length;i++)x[i]/=s;return x};
const bao=(x,vao,ra)=>{const a=floor(vao*FS),b=floor(ra*FS),n=x.length;for(let i=0;i<a&&i<n;i++)x[i]*=sin(i/a*PI/2)**2;for(let i=0;i<b&&i<n;i++)x[n-1-i]*=sin(i/b*PI/2)**2;return x};
// độ to lớn nhất trong một cửa sổ, xấp xỉ LUFS
function doTo(b,cua=.4){const y=b.map(x=>loc(x,f=>cao(60,2)(f)*(1+.585*f*f/(f*f+1500**2)))),n=y[0].length,w=min(n,floor(cua*FS));let s=0,m=0;for(let i=0;i<n;i++){s+=y[0][i]**2+y[1][i]**2;if(i>=w)s-=y[0][i-w]**2+y[1][i-w]**2;if(i>=w-1)m=max(m,s)}return-.7+10*Math.log10(m/w+1e-12)}
const dinh=b=>{let m=0;for(const x of b)for(const v of x)m=max(m,abs(v));return m};
const pan=p=>[cos((p+1)*PI/4)*1.414,sin((p+1)*PI/4)*1.414];

/* ---------- khung khép vòng ---------- */
class Vong{constructor(n){this.N=n;this.b=[new Float64Array(n),new Float64Array(n)]}
  dat(x,t,p=0,k=1){const g=Array.isArray(p)?p:pan(p),o=((floor(t*FS)%this.N)+this.N)%this.N;for(let c=0;c<2;c++){const X=Array.isArray(x)?x[c]:x,B=this.b[c],q=g[c]*k;for(let i=0,j=o;i<X.length;i++){B[j]+=X[i]*q;if(++j==this.N)j=0}}}
  cong(c,x,k){const B=this.b[c];for(let i=0;i<this.N;i++)B[i]+=x[i]*k}
  on(h){return chuanHoa(loc(on(this.N),h,1))}
  cham(fc,m=1){const y=chuanHoa(loc(on(this.N),f=>exp(-((f/fc)**2)),1));for(let i=0;i<y.length;i++)y[i]=(1/(1+exp(-1.5*y[i])))**m;return y}}
// vang bằng bốn vòng trễ đan nhau; chạy hai lượt trên khung khép vòng nên chỗ nối không lộ
function vang(b,t60,toi=3200,vong=1){const n=b[0].length,D=[1687,1931,2203,2591].map(d=>floor(d*FS/24000)),g=D.map(d=>10**(-3*d/FS/t60)),buf=D.map(d=>new Float64Array(d)),ix=[0,0,0,0],lp=[0,0,0,0],a=exp(-TAU*toi/FS),o=[new Float64Array(n),new Float64Array(n)],AP=[[556,.6],[441,.6],[341,.55]].map(([d,k])=>[0,1].map(c=>({b:new Float64Array(floor((d+c*23)*FS/44100*1.6)),i:0,k})));
  for(let l=0;l<(vong?2:1);l++)for(let i=0;i<n;i++){let x=[b[0][i],b[1][i]];for(const p of AP)for(let c=0;c<2;c++){const q=p[c],z=q.b[q.i],y=z-q.k*x[c];q.b[q.i]=x[c]+q.k*y;if(++q.i==q.b.length)q.i=0;x[c]=y}
    const v=[0,0,0,0];let s=0;for(let k=0;k<4;k++){v[k]=buf[k][ix[k]];s+=v[k]}s*=.5;for(let k=0;k<4;k++){let y=(v[k]-s)*g[k]+x[k&1]*.35;lp[k]=y*(1-a)+lp[k]*a;buf[k][ix[k]]=lp[k];if(++ix[k]==D[k])ix[k]=0}
    o[0][i]=v[0]-v[2]*.8+v[1]*.25;o[1][i]=v[1]-v[3]*.8+v[0]*.25}
  return o}

/* ---------- biển, gió, người ---------- */
// một con sóng trên bãi cát thoải: ầm nhẹ từ xa, vỡ thành dải bọt chạy dài theo bờ, rồi nước rút xì xào qua cát
function songCat(to){const n=floor(12.5*FS),v=U(3,3.8),b=[0,1].map(c=>{const w1=loc(on(n),f=>hong(f)*dai(70,300,1.5)(f)*14),w2=loc(on(n),f=>hong(f)*dai(260,1700,1.6)(f)*14),w3=loc(on(n),f=>hong(f)*dai(1300,5200,1.5)(f)*14),lt=c*U(.05,.22),x=new Float64Array(n);let z=0;
    for(let i=0;i<n;i++){const t=i/FS-lt,e1=t<v?exp(-(((t-v)/1.7)**2)):exp(-(t-v)/1.7),e2=t<v?exp(-(((t-v)/.7)**2)):exp(-(t-v)/1.7),e3=t<v+1.1?exp(-(((t-v-1.1)/.95)**2)):exp(-(t-v-1.1)/2.9);if(i%60==0)z=z*.7+U(-.3,.3);x[i]=w1[i]*e1*.6+w2[i]*e2*.85*(1+z*.4)+w3[i]*e3*.62*(1+z*.5)}
    return x});b.forEach(x=>{bao(x,.7,3);for(let i=0;i<n;i++)x[i]*=to});return b}
function bien(s){for(let c=0;c<2;c++){const e=s.cham(.08),x=s.on(f=>hong(f)*dai(70,380,2)(f)),y=s.on(f=>hong(f)*dai(500,2600,1.6)(f)),e2=s.cham(.11);for(let i=0;i<s.N;i++){x[i]*=.6+.6*e[i];y[i]*=.4+.9*e2[i]}s.cong(c,x,.0085);s.cong(c,y,.0032)}
  const L=s.N/FS,n=6;for(let j=0;j<n;j++){const p=U(-.5,.5);s.dat(songCat(U(.65,1)),(j+U(-.14,.14))*L/n,pan(p),.062)}
  for(let j=0;j<5;j++)s.dat(songCat(U(.4,.8)),(j+.5+U(-.2,.2))*L/5,pan(U(-.9,.9)),.02)}
function gio(s){for(let c=0;c<2;c++){const con=s.cham(.06,1.1),r=s.cham(2.6),a=s.on(f=>exp(-((log2(f/230)/.8)**2))/sqrt(f)),b=s.on(f=>exp(-((log2(f/620)/.6)**2))/sqrt(f)),l=s.on(f=>hong(f)*dai(1500,3800,2)(f));for(let i=0;i<s.N;i++){a[i]*=.3+con[i];b[i]*=con[i]**2;l[i]*=con[i]**1.6*(.3+.9*r[i])}s.cong(c,a,.0055);s.cong(c,b,.0035);s.cong(c,l,.0026)}}
// tiếng người lao xao rất xa: vài giọng hát âm tiết ngẫu nhiên qua hai cộng hưởng, vang và mờ hẳn đi
function nguoi(s){const k=new Vong(s.N);for(let g=0;g<11;g++){const f0=g<5?U(270,360):U(130,230),p=U(-.9,.9);let t=U(0,8);while(t<s.N/FS){const am=floor(U(2,7));for(let j=0;j<am;j++){const d=U(.11,.26),n=floor(d*FS),x=new Float64Array(n),F1=U(420,900)*(g<5?1.15:1),F2=U(1000,2100),f1=f0*U(.88,1.2),f2=f1*U(.85,1.12);let ph=0;for(let i=0;i<n;i++){const u=i/n,f=f1+(f2-f1)*u;ph+=TAU*f/FS;let y=0;for(let h=1;h<9;h++){const q=f*h;y+=sin(ph*h)/h**.4*(exp(-(((q-F1)/160)**2))+.5*exp(-(((q-F2)/260)**2))+.05)}x[i]=y*sin(PI*u)**1.2}k.dat(x,t,p,U(.4,1));t+=d*U(.95,1.3)}t+=U(2.5,9)}}
  const v=vang(k.b,1.5,1500);for(let c=0;c<2;c++){const x=loc(v[c],dai(300,1500,2),1);s.cong(c,chuanHoa(x),.0017)}}

/* ---------- tiếng điểm xuyết ---------- */
const noi=(o,x,t,k=1)=>{const j=floor(t*FS);for(let i=0;i<x.length&&i+j<o.length;i++)o[i+j]+=x[i]*k};
function haiAu(){const o=new Float64Array(floor(6*FS));let t=.1;const q=U(.92,1.06),n=floor(U(4,7));for(let j=0;j<n;j++){const d=j<2?U(.42,.6):U(.2,.3),m=floor(d*FS),x=new Float64Array(m);let ph=0;for(let i=0;i<m;i++){const u=i/m,f=q*(1050+520*sin(PI*min(1,u*1.5))**1.1-330*u*u)*(1+.012*sin(TAU*31*i/FS));ph+=TAU*f/FS;x[i]=(sin(ph)+.55*sin(2*ph)+.38*sin(3*ph+.4)+.12*sin(4*ph))*sin(PI*u**.7)**.9*(1-.25*abs(sin(TAU*22*i/FS)))}noi(o,loc(x,thap(3400,1.4)),t,U(.6,1)*(1-j*.09));t+=d+U(.05,.14)}return o}
const ONG=[[1,1,1.7],[2.76,.45,.9],[5.4,.16,.4]];
function chuongKem(){const o=new Float64Array(floor(5.2*FS));let t=.05;for(const l of[0,1])for(let j=0;j<5;j++){const n=floor(1.5*FS),x=new Float64Array(n),f=j%2?1568:1760;for(const[r,a,d]of ONG)if(f*r<9500)for(let i=0;i<n;i++)x[i]+=a*sin(TAU*f*r*i/FS)*exp(-6.9*i/FS/d);bao(x,.001,.3);noi(o,x,t,U(.6,1));t+=j==4?1:U(.17,.22)}return o}
function gheMay(){const n=floor(15*FS),o=new Float64Array(n);let t=.2;while(t<14.6){const m=floor(.07*FS),x=on(m);for(let i=0;i<m;i++){const u=i/FS;x[i]=(x[i]*.35+sin(TAU*88*u)*1.1+sin(TAU*171*u)*.5)*exp(-u/.017)}noi(o,x,t,U(.75,1));t+=.121*U(.97,1.03)}for(let i=0;i<n;i++)o[i]*=exp(-(((i/FS-7.5)/3.7)**2));return loc(o,thap(620,1.4))}
function coiTau(){const n=floor(5*FS),x=new Float64Array(n);for(const[f,a]of[[139,1],[277.6,.6],[416,.3],[555,.12]])for(let i=0;i<n;i++)x[i]+=a*sin(TAU*f*i/FS);return bao(loc(x,thap(480,1.5)),.5,1.8)}

/* ---------- đàn ---------- */
// dây gảy bằng tổng họa âm; uon: đường uốn cao độ [[giây, cent]], rung: [nhịp, độ sâu, lúc bắt đầu]
function day(f0,d,l=1,{uon,rung,T0=3.4,gay=.13,toi=2600,doc=1.05,B=7e-5,mong=.05}={}){const n=floor(d*FS),x=new Float64Array(n),ph=new Float64Array(n);let p=0;for(let i=0;i<n;i++){const t=i/FS;let c=0;if(uon){let j=0;while(j<uon.length-1&&uon[j+1][0]<t)j++;const a=uon[j],b=uon[min(j+1,uon.length-1)],u=b[0]>a[0]?min(1,max(0,(t-a[0])/(b[0]-a[0]))):1;c=a[1]+(b[1]-a[1])*u*u*(3-2*u)}if(rung&&t>rung[2])c+=rung[1]*sin(TAU*rung[0]*(t-rung[2]))*min(1,(t-rung[2])/.35)*exp(-(t-rung[2])/2.4);p+=TAU*f0*2**(c/1200)/FS;ph[i]=p}
  const T=T0*(300/f0)**.45;for(let k=1;k<48;k++){const q=k*sqrt(1+B*k*k),f=f0*q;if(f>FS*.42)break;const a=abs(sin(k*PI*gay))/k**doc*exp(-f/(toi*(.55+.6*l)));if(a<3e-4)continue;const tk=T/(1+(f/1500)**1.15),h=U(0,TAU),r1=exp(-6.91/(tk*.42)/FS),r2=exp(-6.91/tk/FS);let e1=.66*a,e2=.34*a;for(let i=0;i<n;i++){x[i]+=e1*sin(ph[i]*q+h)+e2*sin(ph[i]*q*1.00032+h);e1*=r1;e2*=r2}}
  const m=floor(.03*FS),w=loc(on(m),dai(900,4200));for(let i=0;i<m;i++)x[i]+=w[i]*exp(-i/FS/.0055)*mong*l;for(let i=0;i<n;i++)x[i]*=l*min(1,i/FS/.0022);return bao(x,.0005,min(.5,d/3))}
const bau=(f0,d,l,{uon,rung}={})=>{const n=floor(d*FS),x=new Float64Array(n);let p=0;for(let i=0;i<n;i++){const t=i/FS;let c=0;if(uon)for(let j=0;j<uon.length-1;j++){const a=uon[j],b=uon[j+1];if(t>=a[0]&&(t<b[0]||j==uon.length-2))c=a[1]+(b[1]-a[1])*min(1,(t-a[0])/(b[0]-a[0]))}if(rung&&t>rung[2])c+=rung[1]*sin(TAU*rung[0]*(t-rung[2]))*min(1,(t-rung[2])/.35);p+=TAU*f0*2**(c/1200)/FS;let y=0;for(const[k,a]of[[1,1],[2,.34],[3,.15],[4,.07],[5,.035]])y+=a*sin(k*p)*exp(-6.91*t*(1+.35*(k-1))/5.2);x[i]=y*min(1,t/.007)*l}return bao(x,.001,min(.7,d/3))};
// câu đàn: số là bậc trong thang năm cung, đuôi '.' nửa phách, '-' hai phách, '=' ba phách rưỡi; r rung, n nhấn từ dưới lên, v vuốt xuống
function cau(chu,dan,ho,TH,nhip){const cc=b=>TH[b%5]+1200*floor(b/5),o=new Float64Array(floor(24*FS));let t=.02,het=0;for(const w of chu.split(' ')){const b=+w.match(/\d+/)[0],ph=({'.':.5,'-':2,'=':3.4}[w.match(/[.\-=]/)?.[0]]||1)*nhip*U(.96,1.05),o_={};let u=null;if(w.includes('n'))u=[[0,-(cc(b)-(b?cc(b-1):-200))*.9],[.05,-(cc(b)-(b?cc(b-1):-200))*.88],[.26,0]];if(w.includes('v'))u=[...(u||[[0,0]]),[max(.3,ph*.62),0],[max(.5,ph*.98),-(cc(b)-(b?cc(b-1):-200))]];if(u)o_.uon=u;if(w.includes('r'))o_.rung=dan=='b'?[5.6,34,.22]:[5.1,24,.2];const f=ho*2**(cc(b)/1200),x=dan=='b'?bau(f,ph+.55,U(.65,.82),o_):day(f,ph+(dan=='t'?2.4:1.5),U(.62,.82),{...o_,...(dan=='g'?{T0:2.3,gay:.2,toi:1700,doc:1.12,mong:.07}:{})});noi(o,x,t);het=max(het,floor(t*FS)+x.length);t+=ph}return o.subarray(0,min(het,o.length))}

/* ---------- ghi tệp ---------- */
function wav(b,f){const n=b[0].length,q=Buffer.alloc(44+n*4);q.write('RIFF',0);q.writeUInt32LE(36+n*4,4);q.write('WAVEfmt ',8);q.writeUInt32LE(16,16);q.writeUInt16LE(1,20);q.writeUInt16LE(2,22);q.writeUInt32LE(FS,24);q.writeUInt32LE(FS*4,28);q.writeUInt16LE(4,32);q.writeUInt16LE(16,34);q.write('data',36);q.writeUInt32LE(n*4,40);for(let i=0;i<n;i++)for(let c=0;c<2;c++)q.writeInt16LE(Math.round(max(-1,min(1,b[c][i]))*32767+(random()-random())*.5)|0,44+i*4+c*2);writeFileSync(f,q)}
const T_=mkdtempSync(join(tmpdir(),'am-')),ghi=(b,ten,bit)=>{const f=join(NGHE||T_,ten+'.wav');wav(b,f);execFileSync('/usr/bin/afconvert',['-f','m4af','-d','aac','-b',String(bit),'-q','127',f,join(G,'am',ten+'.m4a')])};
const vongRa=(b,tu,them)=>b.map(x=>{const n=x.length,a=floor(tu*FS),m=n+a+floor(them*FS),o=new Float64Array(m);for(let i=0;i<m;i++)o[i]=x[((i-a)%n+n)%n];return o});

/* ---------- nền và đoạn ---------- */
const am={};{const s=new Vong(1<<20);bien(s);gio(s);nguoi(s);let b=s.b.map(x=>loc(x,f=>cao(70,2)(f)*thap(7800,1.5)(f),1));const k=db(-28-doTo(b,20));b=b.map(x=>x.map(v=>Math.tanh(v*k/.6)*.6));ghi(vongRa(b,0,1.3),'vungtau-nen',72000);am.L=+(s.N/FS).toFixed(6);console.log('nền',am.L,'giây, đỉnh',dinh(b).toFixed(3))}
{R=ngau(188);const D=293.66,NAM=[0,182,520,702,884],XUAN=[0,204,498,702,906],ds=[['g',D*.75,XUAN,.62,'0 2. 3. 4-r 3 2. 1. 2=r'],['b',D,NAM,.76,'2-n 3 5-r 4v 3. 2. 0=r'],['t',D,XUAN,.62,'5 4. 3. 2-r 3 4. 5. 7=r'],['g',D*.75,NAM,.66,'5-r 4 3. 2n 0- 2 3=r'],['b',D,XUAN,.74,'4-n 5 7-r 5. 4. 3 2=r'],['t',D,NAM,.66,'7-r 5. 4. 3-n 2 0=r']],
  diem=[[haiAu,-33],[chuongKem,-37],[haiAu,-35],[gheMay,-33],[coiTau,-35]],o=[[],[]],moc=[];let t=.1;const lang=g=>{for(const c of o)c.push(new Float64Array(floor(g*FS)))};lang(.1);
  const them=(x,kho,uot,loai,duoi,dich)=>{const n=x.length+floor(duoi*FS),y=new Float64Array(n);y.set(x);let m=0;for(const v of y)m=max(m,abs(v));const g=pan(loai?U(-.65,.65):U(-.3,.3)),v=vang([y,y],loai?2.4:2.1,2600,0);let b=[0,1].map(c=>{const z=new Float64Array(n);for(let i=0;i<n;i++)z[i]=(y[i]*g[c]*kho+v[c][i]*uot)/m;return loc(z,thap(6500,1.5)).slice()});const k=db(dich-doTo(b));b=b.map(q=>q.map(e=>Math.tanh(e*k/.42)*.42));let het=n;while(het>FS&&abs(b[0][het-1])+abs(b[1][het-1])<.0012)het--;b=b.map(q=>bao(q.slice(0,het),.004,min(.9,het/FS/3)));moc.push([+t.toFixed(3),+(t+het/FS).toFixed(3),loai]);for(let c=0;c<2;c++)o[c].push(b[c]);lang(.12);t+=het/FS+floor(.12*FS)/FS};
  for(const[d,h,th,nh,c]of ds)them(cau(c,d,h,th,nh),.75,.5,0,1.8,-25);for(const[f,k]of diem)them(f(),.45,.8,1,2.2,k);
  const gop=o.map(l=>{const n=l.reduce((a,x)=>a+x.length,0),r=new Float64Array(n);let i=0;for(const x of l){r.set(x,i);i+=x.length}return r});ghi(gop,'vungtau-doan',64000);am.d=moc;am.f='m4a';console.log('đoạn',t.toFixed(0),'giây,',moc.length,'mẩu, đỉnh',dinh(gop).toFixed(3))}

/* ---------- bản nhạc "Nắng Bãi Sau" ---------- */
let L_;{FS=32000;R=ngau(288);const NHIP=92,ph=60/NHIP,TEN={C:0,D:2,E:4,F:5,G:7,A:9,B:11},cao_=s=>TEN[s[0]]+(s[1]=='#'?1:s[1]=='b'?-1:0)+12*(+s.at(-1)+1),hz=n=>440*2**((n-69)/12),
  HOP={G:[55,59,62,67,71],Gmaj7:[55,59,62,66,71],Em7:[52,59,62,67,71],C:[48,55,60,64,67],Cmaj7:[48,55,59,64,67],D:[50,57,62,66,69],D7:[50,57,60,66,69],Am7:[45,57,60,64,67],Bm7:[47,57,62,66,69],Cm6:[48,57,60,63,67],'G/B':[47,55,62,67,71],E7:[52,59,62,64,68]},
  A='G Bm7 C D7 G Em7 Am7 D7',A2='G Bm7 C D7 G Em7 D7 G',B='C D Bm7 Em7 C G/B Am7 D7',K='Cmaj7 Cm6 G/B E7 Am7 D7 G G',
  a1='D5:1 G5:.5 A5:1 B5:1.5|A5:1 F#5:.5 D5:2.5|E5:1 G5:.5 A5:1 G5:1.5|F#5:3 -:1|D5:1 G5:.5 A5:1 B5:1.5|D6:1 B5:.5 G5:2.5|E5:.5 G5:.5 A5:1 C6:1 B5:1|A5:3 -:1',
  a2='D5:1 G5:.5 A5:1 B5:1.5|A5:1 F#5:.5 D5:2.5|E5:1 G5:.5 A5:1 G5:1.5|F#5:3 -:1|D5:1 G5:.5 A5:1 B5:1.5|D6:1 B5:.5 G5:2.5|E5:.5 G5:.5 A5:1 F#5:1 A5:1|G5:3 -:1',
  bb='E5:1.5 G5:.5 C6:2|B5:1.5 A5:.5 F#5:2|F#5:1 A5:1 D6:2|B5:3 -:1|C6:1.5 B5:.5 G5:2|B5:1.5 A5:.5 G5:2|E5:1 G5:1 C6:1 B5:1|A5:3 -:1',
  k='E5:1.5 G5:.5 B5:2|A5:1.5 G5:.5 Eb5:2|D5:1 G5:1 B5:2|G#5:3 -:1|C6:1.5 B5:.5 A5:2|F#5:1 A5:1 C6:1 A5:1|G5:4|-:4',
  KHUC=[[A,a1,'g'],[A2,a2,'g'],[B,bb,'r'],[A2,a2,'c'],[K,k,'r']],o_=KHUC.length*8;L_=o_*4*ph;const s=new Vong(Math.round(L_*FS)),uot=new Vong(s.N),nem=(x,t,p,k,w)=>{s.dat(x,t,p,k);uot.dat(x,t,p,k*w)},kho=new Map(),nho=(k,f)=>kho.get(k)||(kho.set(k,f()),kho.get(k));
  const uke=(n,l)=>nho('u'+n+l,()=>day(hz(n),1.5,l,{T0:1.5,gay:.26,toi:2100,doc:1.1,mong:.05})),gt=(n,d)=>day(hz(n),d+1.3,.72,{T0:3,gay:.19,toi:2300,doc:1.1,mong:.05,rung:d>1.4?[5,9,.5]:null}),
  tram=n=>nho('b'+n,()=>{const d=ph*2.1,m=floor(d*FS),x=new Float64Array(m),f=hz(n);for(let i=0;i<m;i++){const t=i/FS;x[i]=(sin(TAU*f*t)+.4*sin(TAU*2*f*t)*exp(-t*3)+.12*sin(TAU*3*f*t)*exp(-t*6))*exp(-t*1.1)*min(1,t/.008)}return bao(x,.001,.16)}),
  chuong=(n,d)=>{const m=floor((d+1.6)*FS),x=new Float64Array(m),f=hz(n);for(let i=0;i<m;i++){const t=i/FS;x[i]=(sin(TAU*f*t)*exp(-t*1.7)+.22*sin(TAU*4*f*t)*exp(-t*7)+.05*sin(TAU*9.2*f*t)*exp(-t*18))*(1+.16*sin(TAU*4.6*t))*min(1,t/.003)}return bao(x,.001,.4)},
  sao=(n,d)=>{const m=floor((d+.12)*FS),x=new Float64Array(m),w=loc(on(m),dai(900,4200)),f=hz(n);let p=0;for(let i=0;i<m;i++){const t=i/FS;p+=TAU*f*2**((-40*exp(-t/.03)+9*sin(TAU*4.9*t)*min(1,max(0,(t-.35)/.5)))/1200)/FS;x[i]=(sin(p)+.16*sin(2*p)+.07*sin(3*p)+w[i]*(.012+.06*exp(-t/.06)))}return bao(x,.06,.12)},
  lac=nho('lac',()=>{const m=floor(.07*FS),x=loc(on(m),dai(4200,9000));for(let i=0;i<m;i++)x[i]*=sin(PI*min(1,i/m*1.6)**.6)*exp(-i/FS/.022);return x.slice()}),go=nho('go',()=>{const m=floor(.12*FS),x=new Float64Array(m);for(let i=0;i<m;i++){const t=i/FS;x[i]=(sin(TAU*820*t)+.4*sin(TAU*1340*t))*exp(-t/.018)}return x}),trong=nho('tr',()=>{const m=floor(.25*FS),x=new Float64Array(m);let p=0;for(let i=0;i<m;i++){const t=i/FS;p+=TAU*(62+48*exp(-t/.03))/FS;x[i]=sin(p)*exp(-t/.075)}return x});
  let o=0;KHUC.forEach(([H,G_,ai],q)=>{const hs=H.split(' ');hs.forEach((h,j)=>{const t=(o+j)*4*ph,c=HOP[h],r=c[0],rung_=()=>U(-.006,.006);
      nem(tram(r-(r>50?24:12)),t+rung_(),0,.30,.04);nem(tram(r-(r>50?24:12)+7),t+1.5*ph+rung_(),0,.17,.04);nem(tram(r-(r>50?24:12)),t+2*ph+rung_(),0,.24,.04);nem(tram(r-(r>50?24:12)+7),t+3.5*ph+rung_(),0,.15,.04);
      // ukulele rải theo nhịp bossa: ngón cái, rồi chùm ba nốt đảo phách
      const u=c.slice(1).map(n=>n<60?n+12:n);[[0,1],[.75,0],[1.5,1],[2.25,0],[3,1],[3.5,0]].forEach(([p,m])=>{const l=m?.7:.5;u.slice(m?0:1).forEach((n,z)=>nem(uke(n,l),t+p*ph+z*(m?.014:.009)+rung_(),-.35+z*.1,(m?.105:.075)*U(.8,1.05),.3))});
      if(q)for(let z=0;z<8;z++)nem(lac,t+z*.5*ph+(z%2?.012:0)+rung_(),.45,(z%2?.05:.08)*(z==3||z==6?1.4:1),.12);if(q&&q!=2){nem(go,t+1*ph,-.5,.028,.4);nem(go,t+2.5*ph,-.5,.022,.4)}if(q)nem(trong,t,0,.17,.03);if(q)nem(trong,t+2.5*ph,0,.09,.03);
      // lớp nền mềm ở đoạn giữa
      if(q>1){const d=4*ph+.8,m=floor(d*FS);c.slice(1,4).forEach((n,z)=>{const f=hz(n+12),x=new Float64Array(m);for(let i=0;i<m;i++){const e=i/FS;x[i]=(sin(TAU*f*e)+sin(TAU*f*1.0035*e+1)+.25*sin(TAU*2*f*e))*(1+.1*sin(TAU*.4*e+z))}nem(bao(x,.9,.9),t-.4,[-.6,.1,.6][z],.013,.7)})}});
    let t=o*4*ph;for(const w of G_.split(/[ |]/)){const[n,d]=w.split(':'),g=+d;if(n!='-'){const N=cao_(n),e=g*ph;if(ai=='g')nem(gt(N,e),t+U(-.004,.01),.12,.27,.4);else if(ai=='r')nem(chuong(N,e),t+U(-.004,.008),.18,.12,.55);else{nem(sao(N,e),t,.08,.09,.6);if(g>=1.5)nem(uke(N-12,.5),t+.5*ph,.3,.1,.4)}}t+=g*ph}o+=8});
  const v=vang(uot.b,2.1,4200);let b=s.b.map((x,c)=>{const y=new Float64Array(x.length);for(let i=0;i<y.length;i++)y[i]=x[i]+v[c][i]*.9;return y});
  // lọc trên khung vòng: nối thêm một đoạn hai đầu rồi cắt bỏ
  b=b.map(x=>{const d=FS,y=new Float64Array(x.length+2*d);for(let i=0;i<y.length;i++)y[i]=x[(i-d+x.length)%x.length];return loc(y,f=>cao(42,2)(f)*thap(9500,2)(f)*(1-.16*exp(-((log2(f/3200)/.6)**2)))).slice(d,d+x.length)});
  const to=db(-20-doTo(b,30));b=b.map(x=>x.map(e=>Math.tanh(e*to/.8)*.8));ghi(vongRa(b,.45,.75),'nhac-vungtau',96000);console.log('nhạc',L_.toFixed(2),'giây, đỉnh',dinh(b).toFixed(3))}
rmSync(T_,{recursive:true,force:true});
{const f=join(G,'data/am.json'),J=JSON.parse(readFileSync(f,'utf8'));J.vungtau={L:am.L,d:am.d,f:am.f};writeFileSync(f,JSON.stringify(J))}
{const f=join(G,'data/nhac.json'),J=JSON.parse(readFileSync(f,'utf8'));J.vungtau={ten:'Nắng Bãi Sau',L:+L_.toFixed(6),f:'m4a'};writeFileSync(f,JSON.stringify(J).replace(/","/g,'", "').replace(/":/g,'": ').replace(/,"/g,', "'))}
