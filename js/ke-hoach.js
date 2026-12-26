// Kế hoạch mỗi ngày và chấm chép chính tả. Chỉ tính toán, không đụng tới trang nên kiểm thử riêng được.
const kep=(x,a,b)=>Math.min(b,Math.max(a,x));
// việc mỗi ngày theo số phút rảnh: bài nghe, câu Part 5, bài đọc Part 6 và 7, câu dịch theo cụm, câu chép chính tả
export const MUC={20:{cum:5,nghe:1,p5:10,doc:0,chep:0},40:{cum:5,nghe:2,p5:10,doc:1,chep:0},60:{cum:5,nghe:3,p5:20,doc:2,chep:5}};
export const ngaySo=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');if(!m)return null;const d=new Date(Date.UTC(+m[1],m[2]-1,+m[3]));return d.getUTCMonth()==m[2]-1?Math.floor(d/864e5):null};
// han: số từ đến hạn; sai: số bài sai đến hạn; conToa: số toa từ chưa học; viec: những gì đã làm hôm nay; con: còn mấy ngày tới ngày thi (null nếu chưa đặt)
export function keHoach({han=0,sai=0,conToa=0,viec={},con=null,phut=40}){
  const M=MUC[phut]||MUC[40],v=k=>viec[k]||0,ds=[],them=(k,can,phutMot,lam=v(k))=>{if(can>0)ds.push({k,can,lam:Math.min(lam,can),xong:lam>=can,phut:Math.ceil(Math.max(0,can-lam)*phutMot)})};
  them('on',han+v('on'),1/6);
  // chia đều số toa còn lại cho tới một tuần trước ngày thi; ba ngày cuối chỉ ôn, không học từ mới
  const tong=conToa+v('toa');let toa=tong?1:0;if(con!=null&&con>=0)toa=con<=3?0:kep(Math.ceil(tong/Math.max(1,con-7)),1,phut>=60?3:2);
  them('toa',Math.min(toa,tong),6);them('cum',M.cum,1);them('sai',sai+v('sai'),1);them('nghe',M.nghe,3);them('p5',M.p5,.5);them('doc',M.doc,5);them('chep',M.chep,1);
  return{ds,xong:ds.filter(x=>x.xong).length,tong:ds.length,ke:ds.find(x=>!x.xong)||null,phut:ds.reduce((s,x)=>s+x.phut,0)}}

/* ---------- chép chính tả ---------- */
export const chuanTu=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’`´]/g,"'").replace(/e-mail/g,'email').replace(/[^a-z0-9']+/g,' ').replace(/(^|\s)'+|'+(?=\s|$)/g,'$1').trim();
// so câu gõ với câu gốc theo dãy con chung dài nhất: từ nào khớp đúng thứ tự thì tính đúng
export function soCau(go,goc){const a=chuanTu(go).split(' ').filter(Boolean),tu=goc.split(/\s+/).filter(Boolean),b=[],cua=[];tu.forEach((t,i)=>chuanTu(t).split(' ').filter(Boolean).forEach(x=>{b.push(x);cua.push(i)}));
  const n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Uint16Array(m+1));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]==b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const hop=new Uint8Array(m),thua=[];let i=0,j=0;while(i<n&&j<m){if(a[i]==b[j]){hop[j]=1;i++;j++}else if(L[i+1][j]>=L[i][j+1])thua.push(a[i++]);else j++}while(i<n)thua.push(a[i++]);
  const ra=tu.map((t,k)=>{const o=cua.map((c,q)=>c==k?q:-1).filter(q=>q>=0);return{t,ok:o.every(q=>hop[q])}});return{ra,thua,dung:hop.reduce((s,x)=>s+x,0),tong:m}}
// chọn từ để đục lỗ: ưu tiên từ mang nghĩa, tránh tên riêng và tránh hai lỗ sát nhau
export function choTrong(cau,R=Math.random){const tu=cau.split(/\s+/).filter(Boolean),ung=[];tu.forEach((t,i)=>{const l=t.replace(/[^A-Za-z']/g,'');if(l.length>=3&&!/['-]/.test(t)&&!(i&&/^[A-Z]/.test(t))&&!(i&&/[.?!]"?$/.test(tu[i-1])&&l.length<4))ung.push([R()+(l.length>=5?.6:0),i])});
  ung.sort((a,b)=>b[0]-a[0]);const can=kep(Math.round(tu.length*.34),1,5),ra=[];for(const s of[1,0])for(const[,i]of ung){if(ra.length>=can)break;if(!ra.includes(i)&&!(s&&ra.some(x=>Math.abs(x-i)==1)))ra.push(i)}return ra.sort((a,b)=>a-b)}
