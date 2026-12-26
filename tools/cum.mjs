// Gộp câu tách cụm: node tools/cum.mjs  (tools/cum.txt thành data/cum.json)
// Mỗi bài: {t: tên, m: cách dịch, c: [[[cụm, nghĩa],…], câu dịch xuôi],…]}
import fs from'fs';
const g=new URL('..',import.meta.url).pathname,G=[],loi=[],cau=new Set();
for(const[n,l]of fs.readFileSync(g+'tools/cum.txt','utf8').split('\n').entries()){if(!l.trim()||l.startsWith('//'))continue;const sai=t=>loi.push(`dòng ${n+1}: ${t}`);
  if(l[0]=='#'){const x=l.slice(1).split('|').map(s=>s.trim());if(x.length!=2||!x[1])sai('bài cần tên và cách dịch');G.push({t:x[0],m:x[1],c:[]});continue}
  const[a,b,...du]=l.split('=>').map(s=>s.trim());if(!b||du.length){sai('cần đúng một dấu => trước câu dịch xuôi');continue}
  const cum=a.split('|').map(s=>s.split('=').map(x=>x.trim())),en=cum.map(x=>x[0]).join(' ');
  if(cum.some(x=>x.length!=2||!x[0]||!x[1])){sai('mỗi cụm cần dạng cụm = nghĩa');continue}
  if(cum.length<3||cum.length>6)sai('mỗi câu từ 3 đến 6 cụm');if(!/^[A-Z].*[.?!]$/.test(en))sai('câu cần viết hoa đầu câu và có dấu cuối câu');
  for(const k of[0,1])if(new Set(cum.map(x=>x[k].toLowerCase())).size!=cum.length)sai('có hai cụm giống nhau');
  if(cum.slice(0,-1).some(x=>/[.?!]$/.test(x[0])&&!/^(Mr|Ms|Mrs|Dr)\.$/.test(x[0])))sai('dấu cuối câu nằm giữa câu');
  if(cau.has(en))sai('trùng câu');cau.add(en);G.at(-1).c.push([cum,b])}
if(loi.length){console.error('LỖI\n'+loi.join('\n'));process.exit(1)}
fs.writeFileSync(g+'data/cum.json',JSON.stringify(G));
console.log(G.map(x=>`${x.t}: ${x.c.length}`).join(', '),'| tổng',G.reduce((s,x)=>s+x.c.length,0));
