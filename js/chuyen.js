// Truyện dài kỳ "Ghế số 41": mỗi toa từ chính mở một tập, dùng đúng năm từ của toa đó, để gặp lại từ trong câu chuyện liền mạch.
// Dữ liệu ở data/chuyen.json (ghi ra từ tools/chuyen.txt bằng node tools/chuyen.mjs). Tập nào mở thì tính từ sổ `bai`, không lưu gì thêm.
import {docLen} from './may-doc.js';
export function truyen(c){const{$,$$,e,ic,K,bang,bao,tron,tieng,dung,noi}=c;
let G=null,luot=0,dich=false;const TONG=84;
const nap=async()=>{if(G)return true;try{const r=await fetch('data/chuyen.json');if(!r.ok)throw 0;G=await r.json();return true}catch(x){return false}};
const mo=x=>(K.kho.d.bai[x.b]?.toa||0)>x.t,tim=(b,t)=>G?G.findIndex(x=>x.b==b&&x.t==t):-1;
const dem=()=>Object.entries(K.kho.d.bai).reduce((s,[b,o])=>s+(+b<=28?Math.min(3,o.toa||0):0),0);
const nhan=()=>{const d=dem();return d?`đã mở ${d} trên ${TONG} tập, mỗi toa học xong mở thêm một tập`:'mỗi toa học xong mở một tập, dùng đúng 5 từ vừa học'};
// *từ* trong câu: đủ thì tô, đang điền thì để trống những chỗ từ thứ n trở đi
const cauEn=(s,o)=>e(s).replace(/\*([^*]+)\*/g,(_,t)=>{const i=o.i++;return i<o.n?`<mark>${t}</mark>`:`<span class="trong${i==o.n?' ke':''}">&nbsp;</span>`});
const than=(x,n)=>{const o={i:0,n};return`<div class="tr${dich?' dich':''}" id="tr">${x.c.map(([a,b],i)=>`<p data-i="${i}"><span lang="en">${cauEn(a,o)}</span><small>${e(b)}</small></p>`).join('')}</div>`};
const tu=x=>x.c.flatMap(s=>[...s[0].matchAll(/\*([^*]+)\*/g)].map(m=>m[1]));
const cong=()=>`<div class="nutnhom"><button class="nut p n" data-a="trnghe">${ic('loa')}Nghe cả tập</button><button class="nut p n" data-a="trdich" aria-pressed="${dich}">${dich?'Ẩn':'Hiện'} bản dịch</button></div>`;
/* ---------- điền từ: dùng ở cuối toa và khi mở lại một tập ---------- */
let L=null;const ve=()=>{const{x,n,o}=L;return`<p class="luat trl"><b>Truyện “Ghế số 41”, tập ${L.k+1}.</b> Chạm từ hợp với chỗ trống đang sáng.</p><h2>${e(x.ten)}</h2>${than(x,n)}<div class="gckho" id="trk" role="group" aria-label="Năm từ">${o.map(([t,i])=>`<button class="manh${i<n?' manh-het':''}" data-a="trdien" data-i="${i}" lang="en"${i<n?' disabled aria-hidden="true"':''}>${e(t)}</button>`).join('')}</div>`};
const cuon=()=>$('#tr .ke')?.closest('p').scrollIntoView({block:'nearest'});
const xongHtml=(x,k)=>`<p class="luat trl"><b>Truyện “Ghế số 41”, tập ${k+1}.</b> Đọc lại cả tập một lần, chạm vào câu để xem bản dịch.</p><h2>${e(x.ten)}</h2>${than(x,9)}${cong()}`;
const bat=(k,xong)=>{luot++;dich=false;const x=G[k];L={k,x,n:0,loi:0,xong,o:tron(tu(x).map((t,i)=>[t,i]))}};
function dien(n){if(!L||L.n>4)return;const i=+n.dataset.i;if(i!=L.n&&L.o.find(y=>y[1]==i)[0]!=L.o.find(y=>y[1]==L.n)[0]){L.loi++;tieng.sai();n.classList.remove('nham');void n.offsetWidth;n.classList.add('nham');$('#tr .ke')?.closest('p').classList.add('mo1');cuon();return}
  L.n++;const T=$('.than'),y=T.scrollTop;if(L.n<5){$('#tr').outerHTML=than(L.x,L.n);$$('#trk .manh').forEach(b=>{const x=+b.dataset.i<L.n;b.classList.toggle('manh-het',x);b.disabled=x});T.scrollTop=y;$('#trk .manh:not(.manh-het)')?.focus({preventScroll:true});cuon();return}
  tieng.dung();T.innerHTML=xongHtml(L.x,L.k);T.scrollTop=0;K.nhip();K.luu();L.xong(L.loi)}
/* ---------- trang danh sách và trang đọc ---------- */
async function trang(){const h=location.hash;if(!await nap())return bang('Truyện dài kỳ','<p>Chưa mở được truyện. Kiểm tra mạng rồi thử lại.</p>',{lui:'tu'});if(location.hash!=h)return;const d=G.filter(mo).length,ke=G.findIndex(x=>!mo(x)),cuoi=G.findLastIndex?.(mo)??-1;
  bang('Ghế số 41',`<p>Linh tới Hội An chơi cuối tuần, gặp hai con mèo, rồi bị cuốn vào chuyện một chuyến tàu đêm đã ngừng chạy ba mươi năm. Mỗi toa <b>từ chính</b> học xong mở một tập, viết bằng đúng 5 từ của toa đó.</p>
  ${d?`<a class="nut" style="width:100%" href="#truyen-${G[cuoi].b}-${G[cuoi].t}">Đọc tập ${cuoi+1}: ${e(G[cuoi].ten)}</a>`:''}${ke>=0?`<p class="mo" style="margin:10px 0 14px">Tập chưa mở kế tiếp: <b>${e(G[ke].ten)}</b>. <a href="#hoc-${G[ke].b}">Học toa ${G[ke].t+1} của ${e(c.chuDe(G[ke].b))}</a> để mở.</p>`:'<p class="mo" style="margin:10px 0 14px">Đã mở trọn bộ 84 tập. Đọc lại tập cũ cũng là một cách ôn từ.</p>'}
  ${G.map((x,i)=>`${i%12?'':`<h3 class="nho">Chặng ${i/12+1}: ${e(c.ga(x.b))}</h3>`}${mo(x)?`<a class="hang" href="#truyen-${x.b}-${x.t}"><span>${i+1}. ${e(x.ten)}<small>${e(c.chuDe(x.b))}, toa ${x.t+1}</small></span>${ic('phat')}</a>`:`<div class="hang trkhoa"><span>${i+1}. ${i==ke?e(x.ten):'Chưa mở'}<small>${e(c.chuDe(x.b))}, toa ${x.t+1}</small></span></div>`}`).join('')}`,{lui:'tu'})}
async function doc(b,t){const h=location.hash;if(!await nap()){location.replace('#truyen');return}if(location.hash!=h)return;const k=tim(b,t);if(k<0||!mo(G[k])){location.replace('#truyen');return}
  luot++;dich=false;L=null;const x=G[k],s=G[k+1];bang(`Ghế số 41<small>Tập ${k+1} trên ${TONG}</small>`,xongHtml(x,k),{lam:1,lui:'truyen',chan:`<div class="chan hai"><button class="nut p" data-a="trlai" data-k="${k}">Tự điền lại 5 từ</button>${s&&mo(s)?`<a class="nut" href="#truyen-${s.b}-${s.t}">Tập ${k+2}</a>`:'<a class="nut" href="#truyen">Danh sách tập</a>'}</div>`})}
function lai(n){dung();const k=+n.dataset.k,x=G[k];bat(k,loi=>{$('.bang').insertAdjacentHTML('beforeend',`<div class="chan d"><b class="kq">${ic('dungr')}${loi?`Điền xong, vướng ${loi} lần`:'Điền đúng cả 5 từ'}</b><a class="nut" href="#truyen">Danh sách tập</a></div>`)});bang(`Ghế số 41<small>Tập ${k+1} trên ${TONG}</small>`,ve(),{lam:1,lui:'truyen'});cuon()}
/* ---------- nghe cả tập, câu đang đọc thì sáng lên ---------- */
function nghe(){const S=window.speechSynthesis,x=L?.x||G[tim(...(location.hash.match(/\d+/g)||[]).map(Number))];if(!S||!x)return bao('Máy này chưa có giọng đọc.');dung();const m=++luot;let i=0;
  const cau=()=>{$$('#tr .doc').forEach(p=>p.classList.remove('doc'));if(m!=luot||!$('#tr'))return;if(i>=x.c.length){noi(false);return}const p=$(`#tr p[data-i="${i}"]`);p.classList.add('doc');p.scrollIntoView({block:'nearest'});const u=nghe.u=docLen(x.c[i++][0].replace(/\*/g,''),'W:us',.92);u.onend=()=>setTimeout(cau,260);u.onerror=()=>{noi(false);$$('#tr .doc').forEach(p=>p.classList.remove('doc'))};S.speak(u)};noi(true);cau()}
function hienDich(){dich=!dich;$('#tr').classList.toggle('dich',dich);$$('#tr .mo1').forEach(p=>p.classList.remove('mo1'));const n=$('[data-a=trdich]');n.setAttribute('aria-pressed',dich);n.textContent=(dich?'Ẩn':'Hiện')+' bản dịch'}
document.addEventListener('click',ev=>{const p=ev.target.closest?.('#tr p');if(p&&!$('#trk'))p.classList.toggle('mo1')});
return{nap,nhan,trang,doc,co:(b,t)=>tim(b,t)>=0,bat:(b,t,xong)=>bat(tim(b,t),xong),ve,cuon,roi:()=>{luot++;L=null},
  // tập kế tiếp để hẹn ở cuối toa, và tập có chứa một từ vừa quên
  hen:(b,t)=>{const k=tim(b,t),s=G?.[k+1];return s&&k>=0&&!mo(s)?s.ten:''},cua:(b,i)=>{const k=tim(b,Math.floor(i/5));return k>=0&&mo(G[k])?{k:k+1,ten:G[k].ten,h:`#truyen-${G[k].b}-${G[k].t}`}:null},
  HD:{trdien:dien,trnghe:nghe,trdich:hienDich,trlai:lai}}}
