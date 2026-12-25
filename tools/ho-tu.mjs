// Gộp họ từ: node tools/ho-tu.mjs  (tools/ho-tu.txt thành data/ho-tu.json)
// Mỗi họ: {d:[[loại, từ, nghĩa],…], c:[[thứ tự dạng đúng, từ điền vào câu, câu, dịch, lý do],…]}
import fs from'fs';
const g=new URL('..',import.meta.url).pathname,LOAI=['v','n','adj','adv'],H=[],loi=[];
for(const[n,l]of fs.readFileSync(g+'tools/ho-tu.txt','utf8').split('\n').entries()){if(!l.trim()||l.startsWith('//'))continue;const sai=t=>loi.push(`dòng ${n+1}: ${t}`);
  if(l[0]=='#'){const d=[];for(const x of l.slice(1).split('|')){const[p,t,vi]=x.trim().split(':');if(!LOAI.includes(p)||!/^[a-z]+$/.test(t||'')||!vi||vi=='-'){sai('dạng từ sai '+x);continue}
      // một từ vừa là động từ vừa là danh từ thì chỉ là một lựa chọn
      const c=d.find(y=>y[1]==t);if(c){c[0]+=','+p;if(!c[2].includes(vi))c[2]+='; '+vi}else d.push([p,t,vi])}
    if(d.length<3)sai('một họ cần ít nhất 3 dạng khác nhau');if(H.some(h=>h.d[0][1]==d[0][1]))sai('trùng họ '+d[0][1]);H.push({d,c:[]});continue}
  const x=l.split('|').map(s=>s.trim()),h=H.at(-1);if(x.length!=4||x.some(s=>!s)){sai('cần đủ 4 phần');continue}
  if(x[1].split('___').length!=2)sai('câu cần đúng một chỗ trống');
  // từ điền có thể ở dạng số nhiều hoặc thêm -s
  const goc=t=>[t,t+'s',t+'es',t.replace(/y$/,'ies')],i=h.d.findIndex(y=>y[1]==x[0])>=0?h.d.findIndex(y=>y[1]==x[0]):h.d.findIndex(y=>goc(y[1]).includes(x[0]));
  if(i<0)sai('từ đúng không có trong họ: '+x[0]);if(h.c.some(c=>c[1]==x[0]))sai('một họ hỏi hai lần cùng một từ');h.c.push([i,...x])}
for(const h of H)if(h.c.length<2)loi.push('họ '+h.d[0][1]+' cần ít nhất 2 câu');
if(loi.length){console.error('LỖI\n'+loi.join('\n'));process.exit(1)}
fs.writeFileSync(g+'data/ho-tu.json',JSON.stringify(H));
const dem={};for(const h of H)for(const c of h.c){const k=h.d[c[0]][0];dem[k]=(dem[k]||0)+1}
console.log(H.length,'họ từ,',H.reduce((s,h)=>s+h.d.length,0),'dạng,',H.reduce((s,h)=>s+h.c.length,0),'câu',JSON.stringify(dem));
