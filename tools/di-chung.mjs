// Gộp từ đi chung: node tools/di-chung.mjs  (tools/di-chung.txt thành data/di-chung.json)
// Mỗi nhóm: {t: tên, m: mẹo, c: [[cụm, nghĩa, câu, đúng, [ba đáp án sai], dịch, mẹo riêng],…]}
import fs from'fs';
const g=new URL('..',import.meta.url).pathname,G=[],loi=[],cum=new Set(),cau=new Set();
for(const[n,l]of fs.readFileSync(g+'tools/di-chung.txt','utf8').split('\n').entries()){if(!l.trim()||l.startsWith('//'))continue;const sai=t=>loi.push(`dòng ${n+1}: ${t}`),x=l.replace(/^#/,'').split('|').map(s=>s.trim());
  if(l[0]=='#'){if(x.length!=2)sai('nhóm cần tên và mẹo');G.push({t:x[0],m:x[1],c:[]});continue}
  if(x.length!=7||x.slice(0,6).some(s=>!s)){sai('cần đủ 7 phần');continue}
  const[c,,q,d,s]=x,ds=s.split(',').map(y=>y.trim());if(q.split('___').length!=2)sai('câu cần đúng một chỗ trống');
  if(ds.length!=3||new Set([d,...ds]).size!=4)sai('cần đúng ba đáp án sai khác nhau');
  if(q.startsWith('___')!=/^[A-Z]/.test(d)||ds.some(y=>/^[A-Z]/.test(y)!=/^[A-Z]/.test(d)))sai('viết hoa đáp án chưa khớp vị trí');
  if(cum.has(c))sai('trùng cụm '+c);if(cau.has(q))sai('trùng câu');cum.add(c);cau.add(q);G.at(-1).c.push([c,x[1],q,d,ds,x[5],x[6]])}
if(loi.length){console.error('LỖI\n'+loi.join('\n'));process.exit(1)}
fs.writeFileSync(g+'data/di-chung.json',JSON.stringify(G));
console.log(G.map(x=>`${x.t}: ${x.c.length}`).join(', '),'| tổng',G.reduce((s,x)=>s+x.c.length,0));
