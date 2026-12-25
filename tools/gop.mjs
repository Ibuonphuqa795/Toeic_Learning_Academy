// Gộp dữ liệu câu hỏi và mốc thời gian của giọng đọc: node tools/gop.mjs <thư mục tts/out>
import fs from'fs';import{p1,p2,p3,p4}from'./nghe.mjs';import{p6,p7}from'./doc-hieu.mjs';
const g=new URL('..',import.meta.url).pathname,vao=process.argv[2];
const p5=fs.readFileSync(g+'tools/p5.txt','utf8').split('\n').filter(l=>l.trim()&&l[0]!='#').map((l,i)=>{const[t,s,...r]=l.split('|').map(x=>x.trim());return{id:'p5-'+(i+1),loai:t,cau:s,o:r.slice(0,4),dich:r[4],dung:r[5],sai:r[6]}});
fs.writeFileSync(g+'data/nghe.json',JSON.stringify({p1,p2,p3,p4}));fs.writeFileSync(g+'data/doc.json',JSON.stringify({p5,p6,p7}));
const moc={};for(const f of fs.readdirSync(vao)){const[id,d]=f.split('.');if(d=='json')moc[id]=JSON.parse(fs.readFileSync(vao+'/'+f)).flat().map(x=>Math.round(x*100));else if(d=='mp3')fs.copyFileSync(vao+'/'+f,g+'audio/'+f)}
fs.writeFileSync(g+'data/moc.json',JSON.stringify(moc));console.log(Object.keys(moc).length,'tệp tiếng;',p5.length,'câu Part 5')
