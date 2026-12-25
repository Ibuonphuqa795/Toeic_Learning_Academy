// Chép trang web vào thư mục web/ để đóng gói chung với ứng dụng máy tính.
import {cpSync,rmSync,mkdirSync,existsSync,readFileSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';import {GOM,lapBan} from '../tools/ban.mjs';
const d=dirname(fileURLToPath(import.meta.url)),goc=join(d,'..'),dich=join(d,'web');
rmSync(dich,{recursive:true,force:true});mkdirSync(dich);
for(const x of GOM)if(existsSync(join(goc,x)))cpSync(join(goc,x),join(dich,x),{recursive:true});
rmSync(join(dich,'js','thu.html'),{force:true});
// mã băm phải khớp với trang web, nếu lệch thì ứng dụng sẽ tải lại vô ích
if(lapBan(dich,0).so!==JSON.parse(readFileSync(join(dich,'data/ban.json'),'utf8')).so)throw Error('data/ban.json đã cũ, chạy: node tools/tep.mjs');
