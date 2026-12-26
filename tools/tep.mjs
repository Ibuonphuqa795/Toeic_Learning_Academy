// Ghi danh sách tệp cho bản học không cần mạng và đổi mã trong sw.js. Chạy sau mỗi lần sửa tệp của trang web: node tools/tep.mjs
import {createHash} from 'node:crypto';import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {lapBan} from './ban.mjs';
const G=join(dirname(fileURLToPath(import.meta.url)),'..'),ds=d=>readdirSync(join(G,d)).sort().flatMap(f=>statSync(join(G,d,f)).isDirectory()?ds(d+'/'+f):[d+'/'+f]);
// ứng dụng máy tính cấm mã viết thẳng trong trang, lỡ thêm vào thì bộ cài hỏng ở bước mở thử
if(/<script(?![^>]*\bsrc=)/.test(readFileSync(join(G,'index.html'),'utf8'))){console.error('LỖI: index.html có mã viết thẳng, hãy chuyển sang js/mo-dau.js');process.exit(1)}
// bảng báo cập nhật phải có dòng cho bản sắp ra
const PBM=JSON.parse(readFileSync(join(G,'may-tinh/package.json'),'utf8')).version;if(!readFileSync(join(G,'js/co-moi.js'),'utf8').includes(`MOI=[\n['${PBM}',`)){console.error(`LỖI: js/co-moi.js chưa có dòng đầu cho bản ${PBM}`);process.exit(1)}
const pdf=ds('vendor/pdf').filter(f=>!/LICENSE/.test(f)),loi=['index.html','manifest.webmanifest',...['css','js','data','font','vendor','icon'].flatMap(ds),...ds('img').filter(f=>/nen-/.test(f))].filter(f=>!/^vendor\/(pdf|ocr)|thu\.html$|\.md$|LICENSE|(tep|ban)\.json$/.test(f)),khoTep=[...pdf,...ds('am'),...ds('audio'),...ds('img').filter(f=>!/nen-/.test(f))];
const nangMB=Math.round([...loi,...khoTep].reduce((s,f)=>s+statSync(join(G,f)).size,0)/1e6),fa=join(G,'js/app.js');writeFileSync(fa,readFileSync(fa,'utf8').replace(/const MB=\d+;/,`const MB=${nangMB};`).replace(/const PB='[^']*';/,`const PB='${JSON.parse(readFileSync(join(G,'may-tinh/package.json'),'utf8')).version}';`));
const ma=l=>{const h=createHash('sha1');for(const f of l)h.update(f).update(readFileSync(join(G,f)));return h.digest('hex').slice(0,10)},nang=f=>/^(audio|am|img|font|vendor|icon)\//.test(f);
writeFileSync(join(G,'data/tep.json'),JSON.stringify({loi:[...loi,'data/tep.json'],kho:khoTep}));
const s=join(G,'sw.js');writeFileSync(s,readFileSync(s,'utf8').replace(/const LOI='[^']*',KHO='[^']*'/,`const LOI='loi-${ma(loi.filter(f=>!nang(f)))}',KHO='kho-${ma([...loi,...khoTep].filter(nang))}'`));
const n=l=>(l.reduce((s,f)=>s+statSync(join(G,f)).size,0)/1e6).toFixed(1)+' MB';console.log('lõi',loi.length,n(loi),'| kho',khoTep.length,n(khoTep));
// data/ban.json cho bản máy tính; giờ chỉ đổi khi nội dung đổi, để biết bản nào mới hơn
const fb=join(G,'data/ban.json');let cu={};try{cu=JSON.parse(readFileSync(fb,'utf8'))}catch{}const ban=lapBan(G,Math.floor(Date.now()/1000));if(ban.so!=cu.so)writeFileSync(fb,JSON.stringify(ban));writeFileSync(s,readFileSync(s,'utf8').replace(/BAN='[^']*'/,`BAN='${ban.so}'`));console.log('bản',ban.so,ban.so==cu.so?'không đổi':'mới');
