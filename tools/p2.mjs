// Dựng data/p2-them.json từ tools/p2.txt: câu lẻ Part 2, nối sau 24 câu trong data/nghe.json. Chạy: node tools/p2.mjs
import fs from 'node:fs';
const G=new URL('..',import.meta.url).pathname;
fs.copyFileSync(G+'js/part2.js','/tmp/part2-kiem.mjs');const{LOAI,loaiHoi}=await import('/tmp/part2-kiem.mjs');fs.unlinkSync('/tmp/part2-kiem.mjs');
const goc=JSON.parse(fs.readFileSync(G+'data/nghe.json','utf8')).p2.length,loi=[],ds=[],dem={},cho=[0,0,0];let loai='';
const chuan=s=>s.toLowerCase().replace(/[^a-z ]/g,'').trim(),co=new Map();
for(let n=1;;n++){let D;try{D=JSON.parse(fs.readFileSync(`${G}data/de-${n}.json`,'utf8'))}catch{break}for(const x of D.p2)for(const t of[x.q[0],...x.o.map(o=>o[0])])co.set(chuan(t),`đề ${n}`)}
for(const x of JSON.parse(fs.readFileSync(G+'data/nghe.json','utf8')).p2)for(const t of[x.q[0],...x.o.map(o=>o[0])])co.set(chuan(t),x.id);
fs.readFileSync(G+'tools/p2.txt','utf8').split('\n').forEach((d,i)=>{d=d.trim();if(!d||d[0]=='#')return;const bao=s=>loi.push(`dòng ${i+1}: ${s}`);
  if(d[0]=='='){loai=d.slice(1).trim();if(!LOAI.some(x=>x.k==loai))bao('loại lạ '+loai);return}
  const f=d.split('|').map(x=>x.trim());if(f.length!=11||f.some(x=>!x))return bao(`có ${f.length} ô, cần 11`);
  if(loaiHoi(f[0])!=loai)bao(`"${f[0]}" được xếp vào ${loaiHoi(f[0])}, không phải ${loai}`);
  for(const t of[f[0],f[2],f[5],f[8]]){const k=chuan(t);if(co.has(k)){if(String(co.get(k)).startsWith("đề"))console.log(`nhắc: "${t}" trùng ${co.get(k)}`);else bao(`"${t}" trùng ${co.get(k)}`)};co.set(k,'dòng '+(i+1))}
  // chỗ của đáp án đúng xoay đều A, B, C nhưng không theo nhịp đoán được
  const it=Math.min(...cho),ung=[0,1,2].filter(j=>cho[j]==it),a=ung[(i*7+f[0].length)%ung.length];cho[a]++;
  const s=[[f[5],f[6],f[7]],[f[8],f[9],f[10]]];s.splice(a,0,[f[2],f[3],f[4]]);dem[loai]=(dem[loai]||0)+1;
  ds.push({id:'p2-'+(goc+ds.length+1),q:[f[0],f[1]],a,o:s})});
const dai=ds.filter(x=>x.o.every((o,j)=>j==x.a||o[0].length<x.o[x.a][0].length)).length;
if(dai>ds.length*.45)loi.push(`${dai}/${ds.length} câu có đáp án đúng dài nhất`);
console.log(`${ds.length} câu, A${cho[0]} B${cho[1]} C${cho[2]}, đúng dài nhất ${dai}`,dem);
if(loi.length){console.log('LỖI:\n'+loi.join('\n'));process.exit(1)}
fs.writeFileSync(G+'data/p2-them.json',JSON.stringify(ds));
