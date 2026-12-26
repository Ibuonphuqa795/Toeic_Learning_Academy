// Gộp truyện dài kỳ: node tools/chuyen.mjs  (tools/chuyen.txt thành data/chuyen.json)
// Mỗi tập: "# chủ đề.toa Tên tập", rồi mỗi dòng "câu tiếng Anh|câu tiếng Việt". Năm từ của toa đặt giữa hai dấu *, mỗi từ đúng một lần, được đổi dạng.
import fs from 'fs';
const g=new URL('..',import.meta.url).pathname,TU=JSON.parse(fs.readFileSync(g+'data/tu.json','utf8')),ra=[],loi=[];
const goc=(x,t)=>{x=x.toLowerCase();return x==t||x==t+'s'||x==t+'es'||x==t+'d'||x==t+'ed'||x==t+t.at(-1)+'ed'||x==t.replace(/y$/,'ied')||x==t.replace(/y$/,'ies')||x==t.replace(/e$/,'ing')||x==t+'ing'};
for(const[n,l]of fs.readFileSync(g+'tools/chuyen.txt','utf8').split('\n').entries()){if(!l.trim())continue;const m=l.match(/^# (\d+)\.([0-2]) (.+)$/);
  if(m){ra.push({b:+m[1],t:+m[2],ten:m[3],c:[]});continue}
  const p=l.split('|');if(p.length!=2||!p[0].trim()||!p[1].trim()||/\*/.test(p[1])||(p[0].match(/\*/g)||[]).length%2)loi.push(`dòng ${n+1}: sai khuôn`);ra.at(-1).c.push(p.map(x=>x.trim().replace(/"([^"]*)"/g,'“$1”').replace(/'/g,'’')))}
for(const x of ra){const can=TU[x.b-1].w.slice(x.t*5,x.t*5+5).map(w=>w[0]),co=x.c.flatMap(c=>[...c[0].matchAll(/\*([^*]+)\*/g)].map(m=>m[1])),con=[...can];
  for(const y of co){const i=con.findIndex(t=>goc(y,t));if(i<0)loi.push(`${x.b}.${x.t}: "${y}" không thuộc toa`);else con.splice(i,1)}
  if(con.length)loi.push(`${x.b}.${x.t}: thiếu ${con.join(', ')}`);if(x.c.length<4)loi.push(`${x.b}.${x.t}: dưới 4 câu`)}
const thu=[...Array(4).keys()].map(i=>25+i).concat([...Array(24).keys()].map(i=>i+1)).flatMap(b=>[0,1,2].map(t=>b+'.'+t));if(ra.map(x=>x.b+'.'+x.t).join()!=thu.join())loi.push('thứ tự tập không khớp thứ tự học');
if(loi.length){console.log(loi.join('\n'));process.exit(1)}
fs.writeFileSync(g+'data/chuyen.json',JSON.stringify(ra));console.log('xong',ra.length,'tập,',ra.reduce((s,x)=>s+x.c.length,0),'câu');
