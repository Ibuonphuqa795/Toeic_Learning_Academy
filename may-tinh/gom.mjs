// Chép trang web vào thư mục web/ để đóng gói chung với ứng dụng máy tính.
import {cpSync,rmSync,mkdirSync,existsSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const d=dirname(fileURLToPath(import.meta.url)),goc=join(d,'..'),dich=join(d,'web');
rmSync(dich,{recursive:true,force:true});mkdirSync(dich);
for(const x of['index.html','manifest.webmanifest','css','js','data','img','audio','am','font','icon','vendor'])if(existsSync(join(goc,x)))cpSync(join(goc,x),join(dich,x),{recursive:true});
rmSync(join(dich,'js','thu.html'),{force:true});
