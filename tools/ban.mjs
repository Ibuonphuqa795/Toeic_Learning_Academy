// Danh sách mọi tệp của ứng dụng kèm mã băm. Bản máy tính so danh sách này với trang web để biết tệp nào mới.
import {createHash} from 'node:crypto';import {readFileSync,readdirSync,statSync,existsSync} from 'node:fs';import {join} from 'node:path';
export const VO=1;// tăng lên khi nội dung mới cần vỏ ứng dụng mới, tăng cùng lúc với VO trong may-tinh/cap-nhat.cjs
export const GOM=['index.html','manifest.webmanifest','css','js','data','img','audio','am','font','icon','vendor'];
const duyet=(g,d)=>statSync(join(g,d)).isDirectory()?readdirSync(join(g,d)).sort().flatMap(f=>duyet(g,d+'/'+f)):[d];
export function lapBan(goc,luc,vo=VO,may){const tep={};for(const f of GOM.filter(x=>existsSync(join(goc,x))).flatMap(x=>duyet(goc,x))){if(f=='data/ban.json'||f=='js/thu.html')continue;if(!/^\w[\w.\/-]*$/.test(f)||f.includes('..'))throw Error('tên tệp không hợp lệ: '+f);tep[f]=createHash('sha256').update(readFileSync(join(goc,f))).digest('hex')}
  return{so:createHash('sha256').update(JSON.stringify([vo,tep])).digest('hex').slice(0,16),luc,vo,may,tep}}
