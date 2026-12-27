// Lập danh sách câu cần thu cho từ vựng, trò luyện nghe và bài luyện có nút loa, dùng với tools/thu.py: node tools/viec-them.mjs <tệp ra.json> [danh sách từ cần dùng phiên âm từ điển.json]
// Câu có số của Luyện tai được bốc sẵn một lần rồi ghi vào data/so-noi.json; tệp đã có thì giữ nguyên để khớp với tiếng đã thu.
import fs from 'node:fs';import{join,dirname}from'node:path';import{fileURLToPath}from'node:url';import{ngheP5}from'../js/tieng.js';
globalThis.window??={};// js/may-doc.js hỏi window.speechSynthesis ngay lúc nạp
const{LOAI,raDe}=await import('../js/luyen-tai.js');
const G=join(dirname(fileURLToPath(import.meta.url)),'..'),D=f=>JSON.parse(fs.readFileSync(join(G,'data',f+'.json'),'utf8')),[,,ra,fIpa]=process.argv,viec=[];
const ipa=new Set(fIpa?JSON.parse(fs.readFileSync(fIpa,'utf8')):[]),V=['af_heart','bm_george','am_michael','bf_emma'],GT={'W:us':'af_heart','M:us':'am_michael','W:uk':'bf_emma','M:uk':'bm_george'};
// từ vựng: bốn đoạn mỗi từ, giọng Mỹ, giọng Anh, đọc chậm, câu ví dụ. 24 chủ đề đầu đã có tệp mp3
for(const t of D('tu'))if(t.id>24)viec.push({ra:'t'+t.id,doan:t.w.flatMap((w,i)=>{const p=k=>ipa.has(w[0])&&!w[0].includes(' ')?{ipa:w[k]}:{};return[{t:w[0],v:'af_heart',s:.92,...p(2)},{t:w[0],v:'bf_emma',s:.92,...p(3)},{t:w[0],v:'am_michael',s:.62,...p(2)},{t:w[6],v:V[i%4],s:.95}]})});
const chia=(ten,ds,n)=>{for(let i=0;i<ds.length;i+=n)viec.push({ra:`${ten}-${i/n}`,doan:ds.slice(i,i+n)})};
// truyện Ghế số 41: mỗi tập một tệp
D('chuyen').forEach((x,i)=>viec.push({ra:'chuyen-'+i,doan:x.c.map(c=>({t:c[0].replace(/\*/g,''),v:'af_heart',s:.94}))}));
// Dịch theo cụm: mỗi bài một tệp
D('cum').forEach((x,i)=>viec.push({ra:'cum-'+i,doan:x.c.map((c,j)=>({t:c[0].map(y=>y[0]).join(' '),v:V[j%4],s:.92}))}));
// Ghép câu Part 5: câu lẻ đã điền đúng
chia('gc',D('doc').p5.map((x,i)=>({t:ngheP5(x),v:V[i%4],s:.95})),12);
// cặp từ nghe gần giống: mọi từ của một câu cùng một giọng để so được
chia('cap',D('tai').flatMap(([en,,T],i)=>T.map(([w])=>({t:en.replace('___',w),v:V[i%4],s:.95}))),16);
const fs1=join(G,'data/so-noi.json');if(!fs.existsSync(fs1)){const L=[];for(const l of Object.keys(LOAI)){const co=new Set();for(let g=0,n=0;n<60&&g<5000;g++){const q=raDe(l),m=LOAI[l][3].findIndex(x=>x[0]==q.en);if(q.o.length<3||m<0||co.has(q.v))continue;co.add(q.v);L.push([l,m,q.v,q.d,q.o.filter(x=>x!=q.v),q.vi]);n++}}fs.writeFileSync(fs1,JSON.stringify(L))}
chia('so',JSON.parse(fs.readFileSync(fs1,'utf8')).map(([l,m,,d],i)=>({t:LOAI[l][3][m][0].replace('{}',d),v:V[i%4],s:.95})),20);
// Part 2 lẻ trong data/p2-them.json: người hỏi một giọng, người đáp giọng khác, thứ tự đoạn như tools/de.mjs
const V8=['af_heart','bm_george','am_michael','bf_emma','af_bella','bm_fable','am_fenrir','bf_isabella'];
D('p2-them').forEach((x,k)=>{const v=V8[k%8],v2=V8[(k+1+2*(k%3))%8];viec.push({ra:x.id,doan:[{t:x.q[0],v,s:.97,n:.85},...x.o.flatMap((o,i)=>[{t:'ABC'[i]+'.',v:v2,s:.95,n:.13},{t:o[0],v:v2,s:.96,n:.65}])]})});
// Từ đi chung, Cụm đồng nghĩa: 20 câu một tệp. Họ từ: mỗi họ một tệp, các dạng rồi tới các câu, cùng một giọng
chia('dc',D('di-chung').flatMap(x=>x.c).map((y,i)=>({t:y[2].replace('___',y[3]),v:V[i%4],s:.95})),20);
chia('dn',D('dong-nghia').map((x,i)=>({t:x[4],v:V[i%4],s:.95})),20);
D('ho-tu').forEach((x,h)=>viec.push({ra:'ht-'+h,doan:[...x.d.map(y=>({t:y[1],v:V[h%4],s:.92})),...x.c.map(y=>({t:y[2].replace('___',y[1]),v:V[h%4],s:.95}))]}));
fs.writeFileSync(ra,JSON.stringify(viec));console.log(viec.length,'tệp',viec.reduce((s,x)=>s+x.doan.length,0),'câu');
