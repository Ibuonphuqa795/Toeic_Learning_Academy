// Dịch các đề 200 câu từ tools/de/*.txt sang data/de-<số>.json và danh sách việc cho giọng đọc.
// node tools/de.mjs                 dựng dữ liệu và soát lỗi
// node tools/de.mjs viec <tệp.json> ghi thêm việc cho tools/doc.py (kèm lời dẫn, tên người đọc)
// Mã câu: phần + số đề × 1000 + thứ tự, ví dụ p3-2005 là bài thứ 5 của Part 3 trong đề 2.
import fs from'node:fs';
const G=new URL('..',import.meta.url).pathname,loi=[],DEM=[0,6,25,39,30,30,16,54];
const de=[...new Set(fs.readdirSync(G+'tools/de').map(f=>/^de-(\d+)-/.exec(f)?.[1]).filter(Boolean).map(Number))].sort((a,b)=>a-b);
const coTep=new Set(Object.keys(JSON.parse(fs.readFileSync(G+'data/moc.json'))));
const tach=l=>l.split('|').map(x=>x.trim()),viec=[],LE=[0,8,147,6,6,300,8,13];// tools/de/de-0-*.txt là bài lẻ, đánh số nối sau bài lẻ có sẵn trong data/nghe.json và data/doc.json, ghi ra data/them.json
// giọng: chữ đầu là vùng, số là người thứ mấy
const GIONG={W:{us:['af_heart','af_bella','af_sarah'],uk:['bf_emma','bf_isabella']},M:{us:['am_michael','am_fenrir','am_puck'],uk:['bm_george','bm_fable','bm_lewis']}},DAN='am_michael';
function docTep(n,ten){const p=`${G}tools/de/de-${n}-${ten}.txt`;if(!fs.existsSync(p))return[];const ra=[];let b=null;for(const[i,l0]of fs.readFileSync(p,'utf8').split('\n').entries()){const l=l0.trim();if(!l||l[0]=='#')continue;const o=`de-${n}-${ten}:${i+1}`;if(l[0]=='@'){b={o,p:+l[1],dau:tach(l.slice(2)),d:[]};ra.push(b)}else if(ten=='doc'&&!b)ra.push({o,p:5,d:[[o,l]]});else if(ten=='nghe'||b)b.d.push([o,l])}return ra}
const bangTu=ds=>{const r=ds.map(([,l])=>tach(l.slice(1)));return r};
const hoi=(o,l)=>{const a=tach(l.slice(1));if(a.length!=6)loi.push(`${o}: câu hỏi cần 6 phần, có ${a.length}`);return[a[0],a.slice(1,5),a[5]]};
for(const n of de){const D={p1:[],p2:[],p3:[],p4:[],p5:[],p6:[],p7:[]},dem=Array(8).fill(0),id=p=>`p${p}-${(n?n*1000:LE[p])+D['p'+p].length+1}`;let quay=n;
  for(const b of[...docTep(n,'nghe'),...docTep(n,'doc')]){const{p,o:cho,dau,d}=b;
    if(p==1||p==2){const m=p==1?/^(\S+)\s+([ABCD])$/.exec(dau[0]):/^([ABC])$/.exec(dau[0]);if(!m){loi.push(cho+': dòng đầu sai');continue}const a='ABCD'.indexOf(m.at(-1)),c=d.map(([o,l])=>{const x=tach(l);if(x.length!=(3)&&!(p==2&&l==d[0][1]&&x.length==2))loi.push(`${o}: cần 3 phần`);return x}),q=p==2?c.shift():null;
      if(c.length!=(p==1?4:3))loi.push(`${cho}: ${c.length} lựa chọn`);const I=id(p);D['p'+p].push(p==1?{id:I,anh:'de/'+m[1],a,o:c}:{id:I,q,a,o:c});dem[p]++;
      const V=[['af_heart','us'],['bm_george','uk'],['am_michael','us'],['bf_emma','uk'],['af_bella','us'],['bm_fable','uk'],['am_fenrir','us'],['bf_isabella','uk']],k=quay++,v=V[k%8][0],v2=V[(k+1+2*(k%3))%8][0];
      if(p==1)viec.push({ra:I,doan:c.flatMap((x,i)=>[{t:'ABCD'[i]+'.',v,s:.94,n:.15},{t:x[0],v,s:.94,n:.75}])});
      else viec.push({ra:I,doan:[{t:q[0],v,s:.97,n:.85},...c.flatMap((x,i)=>[{t:'ABC'[i]+'.',v:v2,s:.95,n:.13},{t:x[0],v:v2,s:.96,n:.65}])]})}
    else if(p==3||p==4){const I=id(p),ten=dau[0],loai=p==4?dau[1]:'',vai=Object.fromEntries(dau.at(-1).split(/\s+/).map(x=>x.split(':'))),l=[],q=[],bg=[];
      for(const[o,x]of d){if(x[0]=='+')bg.push([o,x]);else if(x[0]=='?')q.push(hoi(o,x));else{const m=/^([WM]2?):\s*(.*)$/.exec(x);if(!m||!vai[m[1]]){loi.push(o+': không rõ ai nói');continue}const t=tach(m[2]);if(t.length!=2)loi.push(o+': thiếu nghĩa');l.push([m[1],...t])}}
      if(q.length!=3)loi.push(`${cho}: ${q.length} câu hỏi`);const r=bangTu(bg);const x={id:I,ten,l,q};if(r.length)x.bang={ten:r[0][0],cot:r[1],dong:r.slice(2)};if(p==4)x.loai=loai;if(!coTep.has(I))x.v=vai;// bài chưa có tệp thu cần biết ai nói giọng nào
     
      if(r.length!=0&&!q.some(y=>/graphic/.test(y[0])))loi.push(cho+': có bảng mà không hỏi bảng');D['p'+p].push(x);dem[p]+=3;
      // chọn người đọc, không để hai người cùng giới dùng một giọng
      const g={};let k=quay++;for(const[w,a]of Object.entries(vai)){const vung=a.slice(0,2),L=GIONG[w[0]][vung];if(!L){loi.push(cho+': vùng '+a);continue}let v=L[(k+(w[1]?1:0)+(a[2]?1:0))%L.length];if(Object.values(g).includes(v))v=L[(L.indexOf(v)+1)%L.length];g[w]=v}
      const so=p==3?32+(D.p3.length-1)*3:71+(D.p4.length-1)*3,loaiEn=p==3?(Object.keys(vai).length>2?'conversation with three speakers':'conversation'):loai,bangEn=x.bang?` and ${/^[aeiou]/i.test(x.bang.ten)?'':''}graphic`:'';
      const doc=t=>t.replace(/555-0(\d)(\d)(\d)/g,(_,a,b,c)=>'five five five, zero '+[a,b,c].map(z=>['zero','one','two','three','four','five','six','seven','eight','nine'][z]).join(' '));
      viec.push({ra:I,cau:l.length,doan:[...l.map(([w,t])=>({t:doc(t),v:g[w],s:p==3?.99:.97,n:p==3?.32:.42}))],dan:[{t:`Questions ${so} through ${so+2} refer to the following ${loaiEn}${bangEn}.`,v:DAN,s:.96,n:.6}],hoi:q.map((y,i)=>({t:`Number ${so+i}. ${y[0]}`,v:DAN,s:.96,n:.2}))})}
    else if(p==5){const a=tach(d[0][1]);if(a.length!=9){loi.push(`${cho}: Part 5 cần 9 phần, có ${a.length}`);continue}if((a[1].match(/___/g)||[]).length!=1)loi.push(cho+': thiếu chỗ trống');D.p5.push({id:id(5),loai:a[0],cau:a[1],o:a.slice(2,6),dich:a[6],dung:a[7],sai:a[8]});dem[5]++}
    else if(p==6||p==7){const x={id:id(p),loai:dau[0],ten:dau[1]},bai=[];let v=null,q=[];const moi=t=>{v={...(t?{tieu:t}:{}),doan:[]};bai.push(v)};
      for(const[o,l]of d){if(l.startsWith('==')){moi(l.slice(2).trim());continue}if(l[0]=='?'){const a=tach(l.slice(1));if(a.length!=6)loi.push(`${o}: cần 6 phần, có ${a.length}`);q.push(p==6?[a.slice(0,4),a[4],a[5]]:[a[0],a.slice(1,5),a[5]]);continue}if(!v)moi('');if(l[0]==':'){(v.dau??=[]).push(tach(l.slice(1)));continue}if(l[0]=='+'){const r=l.slice(1).split('|').map(z=>z.trim());v.bang?v.bang.dong.push(r):v.bang={cot:r,dong:[]};continue}const a=tach(l);if(a.length!=2)loi.push(`${o}: đoạn văn cần 2 phần, có ${a.length}`);v.doan.push(a)}
      for(const y of bai)if(y.bang&&y.bang.dong.some(r=>r.length!=y.bang.cot.length))loi.push(cho+': bảng lệch cột');
      if(/chat/i.test(bai[0]?.tieu||''))bai[0].chat=1;
      if(p==6){Object.assign(x,bai[0]);const het=bai[0].doan.map(a=>a[0]).join(' ');for(let i=1;i<=4;i++)if(!het.includes(`(${i})`))loi.push(`${cho}: thiếu chỗ trống ${i}`);if(q.length!=4)loi.push(cho+': Part 6 cần 4 câu')}else x.bai=bai;x.q=q;D['p'+p].push(x);dem[p]+=q.length}}
  // soát chung
  for(let p=1;p<8;p++)if(n&&dem[p]!=DEM[p])console.log(`đề ${n}, Part ${p}: ${dem[p]}/${DEM[p]} câu`);
  const trung=(o,cho)=>{if(new Set(o.map(s=>s.toLowerCase())).size!=o.length)loi.push(cho+': trùng lựa chọn '+o.join(' / '))};
  for(const p of[1,2])for(const x of D['p'+p])trung(x.o.map(y=>y[0]),x.id);for(const p of[3,4,7])for(const x of D['p'+p])for(const q of x.q)trung(q[1],x.id+' '+q[0]);for(const x of D.p5)trung(x.o,x.id);for(const x of D.p6)for(const q of x.q)trung(q[0],x.id);
  for(const x of D.p7)for(const q of x.q){const m=/the word "([^"]+)" in paragraph (\d)/.exec(q[0]);if(m){const k=x.bai.some(b=>b.doan.some(a=>new RegExp('\\b'+m[1]+'\\b','i').test(a[0])));if(!k)loi.push(`${x.id}: không thấy từ "${m[1]}"`)}if(/positions marked/.test(q[0])){const t=JSON.stringify(x.bai);for(const i of[1,2,3,4])if(!t.includes(`- [${i}] -`))loi.push(`${x.id}: thiếu vị trí ${i}`)}const h=/when (?:he|she) (?:writes|says), "([^"]+)"/.exec(q[0]);if(h&&!x.bai.some(b=>b.doan.some(a=>a[0].includes(h[1].replace(/[.,?!]$/,'')))))loi.push(`${x.id}: không thấy câu trích ${h[1]}`)}
  for(const p of[3,4])for(const x of D['p'+p])for(const q of x.q){const h=/says, "([^"]+)"/.exec(q[0]);if(h&&!x.l.some(a=>a[1].toLowerCase().includes(h[1].toLowerCase())))loi.push(`${x.id}: không thấy câu trích ${h[1]}`)}
  // đáp án đúng hay dài nhất thì người làm đoán được mà không cần đọc
  {let t=0,c=0;for(const p of[3,4,7])for(const x of D['p'+p])for(const q of x.q){t++;if(q[1][0].length>Math.max(...q[1].slice(1).map(s=>s.length)))c++}if(t&&c/t>.3)loi.push(`đề ${n}: ${c}/${t} câu có đáp án đúng dài nhất, cần dưới 30%`)}
  // Part 1, 2 cũng vậy. Đề 1 đến 3 đã thu tiếng nên giữ nguyên lời
  if(n>3){const L=[...D.p1,...D.p2],lo=L.filter(x=>x.o.every((o,j)=>j==x.a||o[0].length<x.o[x.a][0].length)).length;if(lo>L.length*.45)loi.push(`đề ${n}: ${lo}/${L.length} câu Part 1, 2 có đáp án đúng dài nhất, cần dưới 45%`)}
  const a=[0,0,0,0];for(const x of[...D.p1,...D.p2])a[x.a]++;fs.writeFileSync(`${G}data/${n?'de-'+n:'them'}.json`,JSON.stringify(D));console.log(`đề ${n}: ${dem.reduce((s,x)=>s+x,0)} câu, đáp án Part 1 và 2 A${a[0]} B${a[1]} C${a[2]} D${a[3]}`)}
// lời dẫn đầu mỗi phần, dùng chung cho mọi đề
const L=(ra,...t)=>viec.push({ra,doan:t.map(x=>({t:x,v:DAN,s:.95,n:.45}))});
L('dan-1','Listening section.','Part one.','For each question, look at the picture in your test and listen to four short statements about it.','Choose the statement that best describes what you see.','The statements are not printed, and you will hear them only once.');
L('dan-2','Part two.','You will hear a question or a statement, followed by three responses.','Choose the best response.','Nothing is printed in your test, and everything is spoken only once.');
L('dan-3','Part three.','You will hear conversations between two or more people.','After each conversation, answer three questions about what the speakers say.','Each conversation is played only once.');
L('dan-4','Part four.','You will hear talks given by one speaker.','After each talk, answer three questions about what the speaker says.','Each talk is played only once.');
L('dan-5','This is the end of the listening section.','Now turn to the reading section.');
if(process.argv[2]=='viec')fs.writeFileSync(process.argv[3],JSON.stringify(viec));
if(loi.length){console.log('LỖI:\n'+loi.join('\n'));process.exit(1)}console.log('không có lỗi định dạng')
