// Âm thanh nền theo từng danh thắng: một nền chạy vòng khép kín, cộng các câu nhạc và tiếng điểm xuyết chọn ngẫu nhiên.
// Trên nền đó là một bản nhạc êm có giai điệu và nhịp cho mỗi cảnh, có mức to nhỏ riêng.
// Tự nhỏ lại khi có giọng đọc, im hẳn khi nghe bài hoặc thi, thưa và khẽ hơn khi đang học.
import {mo,dangChay,khiNoi} from './am.js';
const VAO=3.2,RA=2.2,kho=new Map();
let MUC=null,tong=null,lop=null,ten='',bat=true,to=.6,coDan=true,ban=false,noi=false,cam=false,mau=0;
const an=()=>document.hidden;
// chỉ có tới 7,5 kHz nên giải mã ở 24 kHz cho nhẹ bộ nhớ một nửa
const giai=(b,hz=24000)=>new Promise((x,z)=>{let c;try{c=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,hz)}catch(e){c=mo()}const q=c.decodeAudioData(b,x,z);q?.then?.(x,z)});
const tai=async(f,d='mp3')=>{const r=await fetch('am/'+f+'.'+d);if(!r.ok)throw Error(f);return giai(await r.arrayBuffer())};
const lay=t=>{if(kho.has(t)){const p=kho.get(t);kho.delete(t);kho.set(t,p);return p}const p=(async()=>{MUC??=fetch('data/am.json').then(r=>r.json());const m=(await MUC)[t],n=await tai(t+'-nen',m.f);return{m,n,d:tai(t+'-doan',m.f).catch(()=>null)}})();p.catch(()=>{kho.delete(t);MUC=null});kho.set(t,p);while(kho.size>2)kho.delete(kho.keys().next().value);return p};
const muc=()=>!bat||cam||an()?0:to*to*1.9*(noi?.16:1);
const chinh=(tc=.5)=>{const c=dangChay();if(c&&tong){tong.gain.cancelScheduledValues(c.currentTime);tong.gain.setTargetAtTime(muc(),c.currentTime,tc)}};
const ngung=(l,ra=RA)=>{const c=dangChay();clearTimeout(l.h1);clearTimeout(l.h2);l.het=true;if(!c)return;l.g.gain.cancelScheduledValues(c.currentTime);l.g.gain.setTargetAtTime(0,c.currentTime,ra/3.5);setTimeout(()=>{for(const s of l.s)try{s.stop()}catch(e){}l.g.disconnect()},ra*1400+200)};
const ng=(a,b)=>a+Math.random()*(b-a);
// rút lần lượt từ một túi xáo trộn để không nghe lại câu vừa rồi
const tui=ds=>{let t=[],cu=-1;return()=>{if(!t.length){t=ds.map((_,i)=>i).sort(()=>Math.random()-.5);if(t.length>1&&t[t.length-1]==cu)t.reverse()}cu=t.pop();return ds[cu]}};
async function vao(t){
  const c=mo();if(!c||!t)return;const ma=++mau;let k;try{k=await lay(t)}catch(e){return}if(ma!=mau||!bat||cam||an())return;
  if(!tong){tong=c.createGain();tong.gain.value=0;tong.connect(c.destination)}
  if(lop)ngung(lop);const g=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(1,c.currentTime,VAO/3);g.connect(tong);
  const s=c.createBufferSource();s.buffer=k.n;s.loop=true;s.loopStart=.4;s.loopEnd=.4+k.m.L;s.connect(g);s.start(0,.4+Math.random()*k.m.L*.9);
  const l=lop={ten:t,g,s:new Set([s]),het:false,phat:0};chinh(.4);
  const d=await k.d;if(l.het||!d)return;
  const choi=([a,z],v)=>{const c=dangChay();if(!c||l.het)return 0;const q=c.createBufferSource(),e=c.createGain();q.buffer=d;e.gain.value=v;q.connect(e);e.connect(g);q.start(c.currentTime+.03,a,z-a);l.s.add(q);l.phat++;q.onended=()=>{l.s.delete(q);e.disconnect()};return z-a};
  const nhac=tui(k.m.d.filter(x=>x[2]==0)),diem=tui(k.m.d.filter(x=>x[2]==1));
  const gay=()=>{let n=0;if(coDan&&nh==1&&!noi)n=choi(nhac(),ban?.62:1);l.h1=setTimeout(gay,(n+(ban?ng(22,46):ng(7,15)))*1000)},cham=()=>{let n=0;if(!noi)n=choi(diem(),ban?.7:1);l.h2=setTimeout(cham,(n+(ban?ng(34,75):ng(16,34)))*1000)};
  l.h1=setTimeout(gay,ng(2.5,4.5)*1000);l.h2=setTimeout(cham,ng(9,17)*1000)}
/* ---------- bản nhạc của cảnh ---------- */
let nh=2,tn=.5,chon='',DS=null,tongN=null,ban2=null,mauN=0,dem=null,choN={};// chon: bài em tự đổi, bỏ trống thì theo cảnh
const mucN=()=>nh!=2||cam||an()?0:tn*tn*2.4*(noi?.2:1)*(ban?.8:1),bai=()=>chon||ten;
const chinhN=(tc=.6)=>{const c=dangChay();if(c&&tongN){tongN.gain.cancelScheduledValues(c.currentTime);tongN.gain.setTargetAtTime(mucN(),c.currentTime,tc)}};
const dungN=(ra=2.6)=>{const l=ban2;ban2=null;if(!l)return;const c=dangChay();choN[l.t]=(l.tu+c.currentTime-l.luc)%l.L;l.g.gain.cancelScheduledValues(c.currentTime);l.g.gain.setTargetAtTime(0,c.currentTime,ra/3.5);setTimeout(()=>{try{l.s.stop()}catch(e){}l.g.disconnect()},ra*1000+300)};
async function vaoN(t){const c=mo();if(!c||!t)return;const ma=++mauN;try{DS??=await fetch('data/nhac.json').then(r=>r.json());if(!DS[t])return;if(dem?.t!=t){const b=await giai(await(await fetch('am/nhac-'+t+'.'+(DS[t].f||'mp3'))).arrayBuffer(),32000);if(ma!=mauN)return;dem={t,b}}}catch(e){DS=DS||null;return}
  if(ma!=mauN||nh!=2||cam||an())return;if(!tongN){tongN=c.createGain();tongN.gain.value=0;tongN.connect(c.destination)}dungN();const L=DS[t].L,tu=choN[t]||0,g=c.createGain(),s=c.createBufferSource();g.gain.value=0;g.gain.setTargetAtTime(1,c.currentTime,1.1);g.connect(tongN);
  // tệp có dư nửa giây ở đầu và cuối nên vòng nối khép kín
  s.buffer=dem.b;s.loop=true;s.loopStart=.45;s.loopEnd=.45+L;s.connect(g);s.start(0,.45+tu);ban2={t,g,s,L,tu,luc:c.currentTime};chinhN(.5);amCanh.doi?.()}
const xetN=()=>{if(nh!=2||cam||an()){mauN++;chinhN(.35);dungN(1.4);return}chinhN();const t=bai();if(t&&ban2?.t!=t&&dangChay()?.state=='running'&&vaoN.t!=t){vaoN.t=t;vaoN(t).finally(()=>{vaoN.t=''})}};
const xet=()=>{xetN();if(!bat||cam||an()){mau++;if(lop){const l=lop;lop=null;ngung(l,1.4)}chinh(.4);return}chinh();if(ten&&(lop?.ten!=ten||lop.het)&&dangChay()?.state=='running')vao(ten)};
khiNoi(b=>{noi=b;chinh(b?.09:.7);chinhN(b?.12:.9)});
export const amCanh={
  dat({bat:b,to:t,dan:d,nhac:n,toNhac:z}={}){if(n!=null)nh=n;if(z!=null)tn=Math.max(0,Math.min(1,z));if(b!=null)bat=!!b;if(t!=null)to=Math.max(0,Math.min(1,t));if(d!=null)coDan=!!d;xet()},
  canh(t){ten=t;xet()},ban(b){ban=b;chinhN(.9)},cam(b){if(cam!=b){cam=b;xet()}},xet,
  doi:null,async sau(){DS??=await fetch('data/nhac.json').then(r=>r.json()).catch(()=>null);if(!DS)return;const k=Object.keys(DS);chon=k[(k.indexOf(bai())+1)%k.length];choN[chon]=0;xet()},theoCanh(){chon='';xet()},get baiNhac(){return DS?.[bai()]?.ten||''},get tuChon(){return!!chon},
  get tinh(){const c=dangChay();return{may:c?.state||'chưa mở',ten:lop?.ten||'',muc:+(tong?.gain.value||0).toFixed(3),phat:lop?.phat||0,nguon:lop?.s.size||0,bat,nhac:ban2?.t||'',mucNhac:+(tongN?.gain.value||0).toFixed(3)}}};
document.addEventListener('visibilitychange',xet);
