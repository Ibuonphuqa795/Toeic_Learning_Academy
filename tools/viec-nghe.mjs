import {p1,p2,p3,p4} from './nghe.mjs';import fs from 'fs';
const V=['af_heart','bm_george','am_michael','bf_emma'],L=['A','B','C'],J=[];
p1.forEach((s,i)=>J.push({ra:s.id,doan:s.o.flatMap((o,k)=>[{t:'ABCD'[k]+'.',v:V[i%4],s:.95,n:.12},{t:o[0],v:V[i%4],s:.95,n:.7}])}));
p2.forEach((s,i)=>{const q=V[i%4],r=V[(i+1+(i>>2)%2*2)%4];J.push({ra:s.id,doan:[{t:s.q[0],v:q,n:.8},...s.o.flatMap((o,k)=>[{t:L[k]+'.',v:r,s:.95,n:.12},{t:o[0],v:r,n:.6}])]})});
[...p3,...p4].forEach(s=>{const vs=s.g;J.push({ra:s.id,doan:s.l.map(([who,t],i)=>{let v=vs.find(x=>x[1]==(who=='W'?'f':'m'));if(vs.length==3&&who=='M')v=vs[1];return{t,v,s:.98,n:s.id[1]=='3'?.35:.45}})})});
fs.writeFileSync(process.argv[2],JSON.stringify(J));console.log(J.length);
