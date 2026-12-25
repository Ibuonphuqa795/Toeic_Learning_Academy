// Ghi danh sách tệp cho bản học không cần mạng và đổi mã trong sw.js. Chạy sau mỗi lần sửa tệp của trang web: node tools/tep.mjs
import {createHash} from 'node:crypto';import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
const G=join(dirname(fileURLToPath(import.meta.url)),'..'),ds=d=>readdirSync(join(G,d)).sort().flatMap(f=>statSync(join(G,d,f)).isDirectory()?ds(d+'/'+f):[d+'/'+f]);
const pdf=ds('vendor/pdf').filter(f=>!/LICENSE/.test(f)),loi=['index.html','manifest.webmanifest',...['css','js','data','font','vendor','icon'].flatMap(ds),...ds('img').filter(f=>/nen-/.test(f))].filter(f=>!/^vendor\/(pdf|ocr)|thu\.html$|\.md$|LICENSE|tep\.json$/.test(f)),khoTep=[...pdf,...ds('am'),...ds('audio'),...ds('img').filter(f=>!/nen-/.test(f))];
const nangMB=Math.round([...loi,...khoTep].reduce((s,f)=>s+statSync(join(G,f)).size,0)/1e6),fa=join(G,'js/app.js');writeFileSync(fa,readFileSync(fa,'utf8').replace(/const MB=\d+;/,`const MB=${nangMB};`));
const ma=l=>{const h=createHash('sha1');for(const f of l)h.update(f).update(readFileSync(join(G,f)));return h.digest('hex').slice(0,10)},nang=f=>/^(audio|am|img|font|vendor|icon)\//.test(f);
writeFileSync(join(G,'data/tep.json'),JSON.stringify({loi:[...loi,'data/tep.json'],kho:khoTep}));
const s=join(G,'sw.js');writeFileSync(s,readFileSync(s,'utf8').replace(/const LOI='[^']*',KHO='[^']*';/,`const LOI='loi-${ma(loi.filter(f=>!nang(f)))}',KHO='kho-${ma([...loi,...khoTep].filter(nang))}';`));
const n=l=>(l.reduce((s,f)=>s+statSync(join(G,f)).size,0)/1e6).toFixed(1)+' MB';console.log('lõi',loi.length,n(loi),'| kho',khoTep.length,n(khoTep));
