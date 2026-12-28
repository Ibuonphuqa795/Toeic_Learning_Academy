import {GIA,docLen,loi} from './may-doc.js';
import {tep} from './tieng.js';
// Âm thanh: giọng đọc cắt theo mốc thời gian, tiếng báo đúng sai. Âm thanh nền của từng cảnh nằm ở am-canh.js.
let ac=null,ra=null,dang=null;const kho=new Map();
export const mo=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();ra=ac.createGain();ra.connect(ac.destination)}if(ac.state!='running')ac.resume().catch(()=>{});return ac};
export const dangChay=()=>ac;
// báo cho nền biết lúc nào có giọng đọc để nhỏ lại
let nghe=()=>{},dem=0,hNoi=0,hMax=0;export const khiNoi=f=>{nghe=f};
export const noi=b=>{clearTimeout(hNoi);clearTimeout(hMax);hMax=setTimeout(()=>{dem=0;nghe(false)},20000);if(b){dem++;nghe(true)}else{dem=Math.max(0,dem-1);if(!dem)hNoi=setTimeout(()=>{if(!dem)nghe(false)},450)}};
export const MOC={},moKhoa=()=>{mo()};
const lay=id=>{if(kho.has(id))return kho.get(id);const p=(async()=>{const x=await fetch(tep(id));if(!x.ok)throw Error('Không tải được tệp '+id);const b=await x.arrayBuffer();return await new Promise((a,z)=>{const q=mo().decodeAudioData(b,a,z);q?.then?.(a,z)})})();p.catch(()=>kho.delete(id));kho.set(id,p);while(kho.size>3)kho.delete(kho.keys().next().value);return p};
export const napTruoc=id=>{try{if(ac&&MOC[id])lay(id).catch(()=>{})}catch(e){}};
export const kemDung=[];// việc phải dừng cùng: máy đọc chậm
export function dung(){phien++;for(const f of kemDung)f();if(dang){const d=dang;dang=null;try{d.s.onended=null;d.s.stop()}catch(e){}d.x(false)}try{const s=window.speechSynthesis;if(s?.speaking||s?.pending)s.cancel()}catch(e){}}
// phát đoạn thứ k của tệp id; nếu không tải được thì nhờ giọng có sẵn của máy
let phien=0;
export async function phat(...a){noi(true);try{return await phat0(...a)}finally{noi(false)}}
async function phat0(id,k,chu,anhAnh){dung();const p=++phien;const c=mo();const G=GIA.get(id),m=G?null:MOC[id];
  if(c&&m)try{const b=await lay(id);if(p!=phien)return false;const a=Math.max(0,m[k*2]/100-.02),z=m[k*2+1]/100+.09;return await new Promise(x=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.connect(g);g.connect(ra);const t=c.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.012);g.gain.setValueAtTime(1,t+z-a-.03);g.gain.linearRampToValueAtTime(0,t+z-a);dang={s,x};s.onended=()=>{if(dang?.s==s)dang=null;x(true)};s.start(t,a,z-a)})}catch(e){if(p!=phien)return false}
  return await new Promise(x=>{const S=window.speechSynthesis;if(!S||!chu)return x(false);if(G){const u=docLen(chu,G.find(d=>d.k==k)?.v);u.onend=()=>x(true);u.onerror=()=>x(false);phat0.u=u;return S.speak(u)}const u=new SpeechSynthesisUtterance(loi(chu));u.lang=anhAnh?'en-GB':'en-US';u.rate=/^t\d/.test(id)&&k%4==2?.55:.92;const gi=S.getVoices().filter(v=>v.lang.replace('_','-')==u.lang);u.voice=gi.find(v=>/natural|premium|enhanced|siri/i.test(v.name))||gi.find(v=>/google|samantha|daniel|serena|ava|aria|jenny|sonia/i.test(v.name))||gi[0]||null;u.onend=()=>x(true);u.onerror=()=>x(false);S.speak(u)})}
// tiếng báo
const not=(f,t,d,v,kieu='sine')=>{const c=mo();if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+t;o.type=kieu;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(g);g.connect(ra);o.start(n);o.stop(n+d+.05)};
export const tieng={dung(){not(659,0,.35,.09);not(988,.09,.5,.08)},sai(){not(233,0,.28,.1,'triangle');not(196,.12,.34,.09,'triangle')},duc(){not(1480,0,.08,.05,'square');not(740,.02,.12,.07,'triangle')},xong(){[523,659,784,1047,1319].forEach((f,i)=>not(f,i*.11,.9,.075))}};
