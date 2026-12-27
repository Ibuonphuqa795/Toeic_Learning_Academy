// Giọng đọc thu sẵn để riêng trên mạng (thư mục tieng/), nghe tới đâu tải tới đó nên bộ cài và lần mở đầu không nặng thêm.
// data/moc-xa.json ghi mốc của từng tệp, nén bằng 64 ký hiệu: '=' là các đoạn cách đều (khoảng nghỉ rồi độ dài từng đoạn), còn lại mỗi đoạn là đầu đoạn 3 ký hiệu, độ dài 2 ký hiệu.
const KH='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',doc=(s,i,n)=>{let r=0;for(let j=i;j<i+n;j++)r=r*64+KH.indexOf(s[j]);return r},viet=(x,n)=>{let r='';for(;n--;x=Math.floor(x/64))r=KH[x%64]+r;return r};
// Máy nghe rồi thì giữ tệp đó mãi, nên bài thu lại phải mang tên mới: t84 thành t84-v2. XA nhớ mã bài ứng với tên tệp nào.
export const XA=new Map();
export const maBai=ten=>ten.replace(/-v\d+$/,'');
export const tep=id=>XA.has(id)?`tieng/${XA.get(id)}.m4a`:`audio/${id}.mp3`;
export function nenMoc(m){const g=m.length>2?m[2]-m[1]:0;let deu=m[0]==0&&g>=0&&g<4096;for(let i=0;i<m.length;i+=2){if(m[i+1]-m[i]>4095||m[i+1]<=m[i])throw Error('đoạn quá dài');if(i&&m[i]-m[i-1]!=g)deu=false}
  return deu?'='+viet(g,2)+m.filter((_,i)=>i%2).map((z,i)=>viet(z-m[i*2],2)).join(''):m.filter((_,i)=>i%2).map((z,i)=>viet(m[i*2],3)+viet(z-m[i*2],2)).join('')}
export function giaiMoc(s){const m=[];if(s[0]=='='){const g=doc(s,1,2);let t=0;for(let i=3;i<s.length;i+=2){const z=t+doc(s,i,2);m.push(t,z);t=z+g}}else for(let i=0;i<s.length;i+=5){const a=doc(s,i,3);m.push(a,a+doc(s,i+3,2))}return m}
export const napXa=(d,MOC)=>{for(const ten in d){const id=maBai(ten);if(!MOC[id]){MOC[id]=giaiMoc(d[ten]);XA.set(id,ten)}}};
export const ngheP5=x=>x.cau.replace('___',x.o[0]);
