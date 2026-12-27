// Thử tự cập nhật trên ứng dụng thật: node thu-cap-nhat.mjs <tệp chạy> [tham số thêm...]. Cần chạy gom.mjs trước.
import {spawn} from 'node:child_process';import http from 'node:http';import {cpSync,mkdirSync,mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {lapBan} from '../tools/ban.mjs';
const[exe,...them]=process.argv.slice(2),web=join(dirname(fileURLToPath(import.meta.url)),'web'),T=mkdtempSync(join(tmpdir(),'cn-')),W=join(T,'web');cpSync(web,W,{recursive:true});
let xin=[];const sv=http.createServer((q,r)=>{const p=new URL(q.url,'http://x').pathname.slice(1);xin.push(p);try{r.end(readFileSync(join(W,p)))}catch{r.statusCode=404;r.end()}});await new Promise(x=>sv.listen(0,'127.0.0.1',x));const nguon=`http://127.0.0.1:${sv.address().port}/`;
const goc=readFileSync(join(W,'js/app.js'),'utf8'),san=JSON.parse(readFileSync(join(W,'data/ban.json')));let luc=san.luc;
const ra=(ma,o={})=>{writeFileSync(join(W,'js/app.js'),ma);const b=lapBan(W,++luc,o.vo);if(o.sai)b.tep['css/app.css']='0'.repeat(64);writeFileSync(join(W,'data/ban.json'),JSON.stringify(b))},moi=n=>`${goc}\ndocument.documentElement.dataset.thu='${n}';`;
const chay=(co=[])=>new Promise((x,z)=>{xin=[];let s='';const p=spawn(exe,[...them,'--kiem='+join(T,'nho'),'--nguon='+nguon,...co],{stdio:['ignore','pipe','pipe']}),h=setTimeout(()=>{p.kill("SIGKILL")},240000);p.stdout.on('data',d=>s+=d);p.stderr.on('data',d=>s+=d);p.on('error',z);p.on('close',()=>{clearTimeout(h);const m=/CAPNHAT (.*)/.exec(s);m?x(JSON.parse(m[1])):z(Error('không có kết quả: '+s.slice(-1500)))})});
let hong=0;const thu=async(ten,mong,co)=>{const k=await chay(co),n=xin.filter(f=>f!='data/ban.json').length;const ok=Object.entries({...mong}).every(([a,b])=>a=='tai'?n==b:k[a]===b);if(!ok)hong++;console.log(ok?'đạt':'HỎNG',ten,JSON.stringify(k),'tải',n)};
await thu('chưa có gì mới',{ket:'cu',trang:'',tai:0});
ra(moi(2));await thu('có bản mới, chỉ tải tệp đã đổi',{ket:'moi',trang:'',tai:1});await thu('lần mở sau dùng bản mới',{ket:'cu',trang:'2',tai:0});
ra(moi(3),{sai:1});await thu('tệp tải về sai mã thì không nhận',{ket:'loi',trang:'2'});await thu('vẫn chạy bản cũ',{trang:'2'});
ra(moi(4),{vo:99});await thu('nội dung cần bộ cài mới',{ket:'vo',trang:'2'});
ra('throw 1');await thu('tải một bản hỏng',{ket:'moi',trang:'2'});await thu('bản hỏng tự quay về bản trong bộ cài',{ket:'bo',lui:true,trang:''});
ra(moi(5));await thu('có bản sửa',{ket:'moi',trang:''});await thu('dùng bản sửa',{ket:'cu',trang:'5'});
ra(moi(6));await thu('bấm Dùng ngay thì đổi bản liền',{ket:'cu',trang:'6'},['--doi']);
// giọng đọc không có trong bộ cài: lần đầu lấy từ trang web, mất mạng thì dùng bản đã giữ
mkdirSync(join(W,'tieng'),{recursive:true});writeFileSync(join(W,'tieng/thu-1.m4a'),Buffer.alloc(3210,7));ra(goc+`\nfetch('tieng/thu-1.m4a',{headers:{range:'bytes=10-109'}}).then(async r=>{document.documentElement.dataset.thu='tiếng '+r.status+' '+(await r.arrayBuffer()).byteLength});`);
await thu('tải bản có giọng đọc',{ket:'moi'});await thu('giọng đọc lấy từ trang web',{ket:'cu',trang:'tiếng 206 100',tai:1});await thu('lần sau dùng bản đã giữ',{ket:'cu',trang:'tiếng 206 100',tai:0});
sv.close();sv.closeAllConnections?.();await thu('mất mạng vẫn mở được, vẫn nghe được',{ket:'loi',trang:'tiếng 206 100'});
rmSync(T,{recursive:true,force:true});console.log(hong?hong+' mục hỏng':'tự cập nhật: đạt hết');process.exit(hong?1:0);
