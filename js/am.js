// Âm thanh: giọng đọc cắt theo mốc thời gian, tiếng báo đúng sai, tiếng nước và đàn ở màn hình ga.
let ac=null,ra=null,dang=null;const kho=new Map();
const mo=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();ra=ac.createGain();ra.connect(ac.destination)}if(ac.state!='running')ac.resume().catch(()=>{});return ac};
export const MOC={},moKhoa=()=>{mo()};
const lay=id=>{if(kho.has(id))return kho.get(id);const p=(async()=>{const x=await fetch('audio/'+id+'.mp3');if(!x.ok)throw Error('Không tải được tệp '+id);const b=await x.arrayBuffer();return await new Promise((a,z)=>{const q=mo().decodeAudioData(b,a,z);q?.then?.(a,z)})})();p.catch(()=>kho.delete(id));kho.set(id,p);while(kho.size>3)kho.delete(kho.keys().next().value);return p};
export const napTruoc=id=>{try{if(ac)lay(id).catch(()=>{})}catch(e){}};
export function dung(){if(dang){const d=dang;dang=null;try{d.s.onended=null;d.s.stop()}catch(e){}d.x(false)}try{window.speechSynthesis?.cancel()}catch(e){}}
// phát đoạn thứ k của tệp id; nếu không tải được thì nhờ giọng có sẵn của máy
let phien=0;
export async function phat(id,k,chu,anhAnh){dung();const p=++phien;const c=mo();const m=MOC[id];
  if(c&&m)try{const b=await lay(id);if(p!=phien)return false;const a=Math.max(0,m[k*2]/100-.02),z=m[k*2+1]/100+.09;return await new Promise(x=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.connect(g);g.connect(ra);const t=c.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.012);g.gain.setValueAtTime(1,t+z-a-.03);g.gain.linearRampToValueAtTime(0,t+z-a);dang={s,x};s.onended=()=>{if(dang?.s==s)dang=null;x(true)};s.start(t,a,z-a)})}catch(e){if(p!=phien)return false}
  return await new Promise(x=>{const S=window.speechSynthesis;if(!S||!chu)return x(false);const u=new SpeechSynthesisUtterance(chu);u.lang=anhAnh?'en-GB':'en-US';u.rate=.92;u.onend=()=>x(true);u.onerror=()=>x(false);S.speak(u)})}
// tiếng báo
const not=(f,t,d,v,kieu='sine')=>{const c=mo();if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+t;o.type=kieu;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(g);g.connect(ra);o.start(n);o.stop(n+d+.05)};
export const tieng={dung(){not(659,0,.35,.09);not(988,.09,.5,.08)},sai(){not(233,0,.28,.1,'triangle');not(196,.12,.34,.09,'triangle')},duc(){not(1480,0,.08,.05,'square');not(740,.02,.12,.07,'triangle')},xong(){[523,659,784,1047,1319].forEach((f,i)=>not(f,i*.11,.9,.075))}};
// không gian ở ga: nước vỗ, gió, tiếng đàn tranh thưa theo ngũ cung
let nen=null;export function khongGian(bat){const c=bat?mo():ac;if(!c)return;if(!bat){if(nen){const n=nen;nen=null;clearTimeout(n.h);n.g.gain.cancelScheduledValues(c.currentTime);n.g.gain.setTargetAtTime(0,c.currentTime,.35);setTimeout(()=>{try{n.s.stop();n.l.stop();n.g.disconnect()}catch(e){}},1600)}return}
  if(nen)return;const g=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(.55,c.currentTime,1.2);g.connect(ra);
  const L=c.sampleRate*4,b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);let y=0;for(let i=0;i<L;i++){y=y*.97+(Math.random()*2-1)*.03;d[i]=y*3.2*Math.min(1,i/9000,(L-i)/9000)}
  const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=520;const w=c.createGain();w.gain.value=.28;const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.13;lg.gain.value=.13;l.connect(lg);lg.connect(w.gain);s.connect(f);f.connect(w);w.connect(g);s.start();l.start();
  const thang=[220,247,294,330,392,440,494,587],dan=fr=>{const n=Math.round(c.sampleRate/fr),N=c.sampleRate*2.6|0,bf=c.createBuffer(1,N,c.sampleRate),x=bf.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;for(let i=n;i<N;i++)x[i]=(x[i-n]+x[Math.max(0,i-n-1)])*.4985;const q=c.createBufferSource(),v=c.createGain();q.buffer=bf;v.gain.value=.11;q.connect(v);v.connect(g);q.start()};
  nen={g,s,l,h:0};const o=nen;let vt=3;const gay=()=>{if(nen!=o)return;if(!document.hidden){const k=1+Math.floor(Math.random()*3);for(let i=0;i<k;i++)setTimeout(()=>{if(nen!=o)return;vt=Math.max(0,Math.min(7,vt+Math.floor(Math.random()*5)-2));dan(thang[vt])},i*(260+Math.random()*200))}o.h=setTimeout(gay,2600+Math.random()*3600)};o.h=setTimeout(gay,1200)}
