// Đọc lại chỗ ngắt cụm trên mọi bài Part 6 và 7: node tools/thu-ngat.mjs [số câu in ra] [hạt giống]
// Báo số câu còn cụm quá dài, và lỗi nếu việc chèn dấu ngắt làm đổi chữ của bài.
import{readFileSync as doc,readdirSync}from'node:fs';import{choNgat,ngatCum}from'../js/ngat-cum.js';
const D=new URL('../data/',import.meta.url),so=+(process.argv[2]??40);let hat=+(process.argv[3]??1);const nn=()=>(hat=hat*16807%2147483647)/2147483647;
const S=[];let loi=0,doan=0;const e=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
for(const f of['doc.json',...readdirSync(D).filter(f=>/^de-\d+\.json$/.test(f))]){const x=JSON.parse(doc(new URL(f,D)));
  for(const b of[...x.p6,...x.p7.flatMap(d=>d.bai)])for(const[en]of b.doan||[]){doan++;const h=e(en),r=ngatCum(h);if(r.replace(/<i class="ng"[^>]*> \/<\/i>/g,'')!=h){loi++;console.log('ĐỔI CHỮ:',en)}
    const ws=en.trim().split(/\s+/),o=choNgat(ws);let c=[[]];ws.forEach((w,i)=>{if(o.has(i))c.push([]);c.at(-1).push(w);if(/[.!?]["”’')]*$/.test(w)&&i<ws.length-1&&!/^(Mr|Ms|Mrs|Dr|a\.m|p\.m)\.$/.test(w)){S.push(c);c=[[]]}});S.push(c)}}
const dai=S.filter(c=>c.some(x=>x.length>9)),nhieu=S.filter(c=>c.length>1);
console.log(`${doan} đoạn, ${S.length} câu, ${nhieu.length} câu có ngắt, ${dai.length} câu còn cụm trên 9 chữ, ${loi} lỗi`);
const in_=(L,n)=>{L=[...L];while(n-->0&&L.length)console.log(' ',L.splice(Math.floor(nn()*L.length),1)[0].map(c=>c.join(' ')).join(' / '))};
in_(nhieu,so);console.log('--- còn cụm dài');in_(dai,Math.ceil(so/3));process.exit(loi?1:0);
