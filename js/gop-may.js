// Gộp sổ học của hai máy cùng một người. g: sổ lần đồng bộ trước (null nếu máy này chưa đồng bộ lần nào), m: sổ máy này (sửa tại chỗ), k: sổ trên mạng.
// Cả ba đã qua sach() trong kho.js nên cùng khuôn. Chỗ nào chỉ một bên đổi thì lấy bên đó; cả hai cùng đổi thì theo luật riêng bên dưới, không bên nào mất công học.
const vat=x=>!!x&&typeof x=='object'&&!Array.isArray(x),nhu=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
const CACH=[0,1,2,4,8,16,32],lanOn=o=>o.b>0?o.h-CACH[o.b]:-1;// ngày ôn gần nhất, suy ra từ ngày hẹn
// số đếm: có gốc chung thì cộng phần thêm của cả hai máy; chưa có gốc thì lấy số lớn hơn, vì hai sổ có thể vốn chép từ nhau
const cong=(a,b=0,c=0,g)=>g?Math.max(0,b+c-(a||0)):Math.max(b,c);
const tu=(a,b,c)=>{const x=lanOn(b),y=lanOn(c),n=y>x||y==x&&c.b>b.b?{...c}:{...b};n.x=Math.max(b.x||0,c.x||0);n.s=(b.s||0)==(a?.s||0)?c.s||0:b.s||0;if(n.b)delete n.l;return n};
const cau=(a,b,c,g)=>{const n=c.n>b.n||c.n==b.n&&c.k&&!b.k?{...c}:{...b};n.n=cong(a?.n,b.n,c.n,g);return n};
const cap=(a,b,c,g)=>g?[0,1].map(i=>cong(a?.[i],b[i],c[i],1)):c[1]>b[1]?c:b;
const ds=(b,c)=>[...b,...c.filter(y=>!b.some(z=>z.t==y.t))].sort((y,z)=>y.t-z.t);
// giấy ghi chú: gộp theo dòng. a gốc chung, b bản đang giữ, c bản kia. Dòng bên nào xóa thì bỏ, dòng bên nào thêm thì giữ, cùng sửa một dòng thì để cả hai
export function gopDong(a,b,c){if(b===c||c===a)return b;if(b===a)return c;
  const dem=ds=>{const m=new Map();for(const x of ds)m.set(x,(m.get(x)||0)+1);return m};
  const B=b.split('\n'),C=c.split('\n'),A=dem(a.split('\n')),nb=dem(B),nc=dem(C),da=new Map();
  return [...B,...C].filter(x=>{
    const g=A.get(x)||0,l=nb.get(x)||0,r=nc.get(x)||0;
    const can=Math.min(g,l,r)+Math.max(0,l-g,r-g),n=da.get(x)||0;
    if(n>=can)return false;
    da.set(x,n+1);return true;
  }).join('\n')}
// nhiều trang nằm chung một chuỗi, cách nhau bằng \f. Trang không xóa được nên số thứ tự không đổi, gộp từng trang một
export const gonGhi=t=>t.split('\f').slice(0,20).map(x=>x.slice(0,8000)).join('\f').replace(/\f+$/,'');
export function gopTrang(a,b,c){const[A,B,C]=[a,b,c].map(x=>x.split('\f'));return gonGhi(Array.from({length:Math.max(B.length,C.length)},(_,i)=>gopDong(A[i]||'',B[i]||'',C[i]||'')).join('\f'))}
// s: lúc sửa cuối, 0 là chưa từng ghi. Máy còn bản cũ gửi lên sổ không có mục này thì không phải là đã xóa
export const gopGhi=(a,b,c)=>!(c?.s>0)?b:!(b?.s>0)||a?.s&&b.s===a.s?c:b.t===c.t?(c.s>b.s?c:b):a?.s&&c.s===a.s?b:{t:gopTrang(a?.t||'',b.t,c.t),s:Math.max(b.s,c.s)+1};
export function gopMay(g,m,k){const co=!!g,G=g||{};m.gn=gopGhi(G.gn,m.gn,k.gn)||{t:'',s:0};
  // từng mục trong một ngăn; hai: luật khi cả hai máy cùng đổi một mục
  const ngan=(a,b,c,hai)=>{a=vat(a)?a:{};for(const x of new Set([...Object.keys(b),...Object.keys(c)])){const p=a[x],q=b[x],r=c[x];if(nhu(q,r))continue;
    if(nhu(r,p))continue;if(nhu(q,p)){if(r===undefined)delete b[x];else b[x]=r;continue}
    if(q===undefined)b[x]=r;else if(r!==undefined)b[x]=hai(p,q,r)}return b};
  const dem=(a,b,c)=>{a=vat(a)?a:{};for(const x of new Set([...Object.keys(b),...Object.keys(c)]))b[x]=cong(a[x],b[x],c[x],co);return b},to=(p,q,r)=>Math.max(q,r),giu=(p,q)=>q;
  ngan(G.tu,m.tu,k.tu,tu);ngan(G.cau,m.cau,k.cau,(p,q,r)=>cau(p,q,r,co));ngan(G.bai,m.bai,k.bai,(p,q,r)=>({toa:Math.max(q.toa,r.toa)}));
  for(const x of['chep','gs'])ngan(G[x],m[x],k[x],giu);ngan(G.cu,m.cu,k.cu,to);for(const x of['tai','gc'])ngan(G[x],m[x],k[x],(p,q,r)=>cap(p,q,r,co));
  dem(G.ngay,m.ngay,k.ngay);for(const x of['thi','nd'])m[x]=ds(m[x],k[x]).slice(x=='thi'?-40:-80);
  // đề 200 câu: bài đang làm dở giữ của máy này, kết quả thì lấy lần nộp sau
  ngan(G.de,m.de,k.de,(p,q,r)=>ngan(p,{...q},r,(_,y,z)=>y.t&&z.t&&z.t>y.t?z:y));
  // hai máy cùng điền một phiếu thì gộp từng câu; khác đề thì giữ phiếu của máy này. m: lúc xóa phiếu làm lại, phiếu mới hơn thắng, không trộn đáp án lượt cũ vào
  if(!nhu(m.drive,k.drive)){const b=m.drive,x=k.drive,cung=(p,q)=>p.bo===q.bo&&p.de===q.de&&(p.m||0)===(q.m||0),a=G.drive&&cung(G.drive,b)?G.drive:{};if((b.m||0)!==(x.m||0)){if((x.m||0)>(b.m||0))m.drive=x}else if(nhu(b,G.drive||{})||!Object.keys(b).length)m.drive=x;else if(!nhu(x,G.drive||{})&&x.tl&&cung(b,x))for(const i of['tl','key'])b[i]=ngan(a[i]||{},{...b[i]},x[i]||{},giu)}
  // việc trong ngày: cùng ngày thì cộng, khác ngày thì lấy ngày mới hơn
  if(m.viec.n===k.viec.n){const n=m.viec.n,a=G.viec?.n===n?G.viec:{};const x=Math.max(m.viec.tcm||0,k.viec.tcm||0);dem(a,m.viec,k.viec);if(x)m.viec.tcm=x;if(n!==undefined)m.viec.n=n}else if((k.viec.n||0)>(m.viec.n||0))m.viec=k.viec;
  // thư: máy nào nhận trước thì tính ngày đó, mở ở máy nào cũng là đã mở. Lá cũ được gửi lại (cách từ 30 ngày) thì lấy lần sau. Không bao giờ bỏ lá nào, kể cả khi máy còn bản cũ gửi lên sổ không có mục thư
  {const a=m.thu||(m.thu={}),b=k.thu||{};for(const x of Object.keys(b)){const p=a[x],q=b[x];a[x]=!p?q:Math.abs(p.n-q.n)>=30?p.n>q.n?p:q:{...(p.n<=q.n?p:q),m:p.m||q.m?1:0}}}
  const T=G.tc||{};dem(T.ngay,m.tc.ngay,k.tc.ngay);ngan(T.kl,m.tc.kl,k.tc.kl,to);ngan(T.giu,m.tc.giu,k.tc.giu,giu);ngan(T.ch,m.tc.ch,k.tc.ch,giu);ngan(T.do,m.tc.do,k.tc.do,giu);ngan(T.mac,m.tc.mac,k.tc.mac,giu);m.tc.an=Math.max(m.tc.an||0,k.tc.an||0);m.tc.tieu=cong(T.tieu,m.tc.tieu,k.tc.tieu,co);m.tc.ve=Math.min(2,cong(T.ve,m.tc.ve,k.tc.ve,co));
  // lựa chọn chung: chưa có gốc thì lựa chọn đã đặt trên mạng được ưu tiên hơn giá trị trống
  for(const x of Object.keys(k.cd))if(!nhu(m.cd[x],k.cd[x])&&(co?nhu(m.cd[x],G.cd?.[x]):k.cd[x]))m.cd[x]=k.cd[x];m.cd.thu=Math.max(m.cd.thu||0,k.cd.thu||0);
  return m}
