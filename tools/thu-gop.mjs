// Thử luật gộp sổ học của nhiều máy: node tools/thu-gop.mjs. Hai máy giả học ngẫu nhiên, đồng bộ xen kẽ, cuối cùng phải giống nhau và không mất công học.
globalThis.addEventListener=()=>{};globalThis.dispatchEvent=()=>{};globalThis.document={addEventListener(){}};
const o={};let ten='';globalThis.localStorage={getItem:k=>o[ten+k]??null,setItem:(k,v)=>{o[ten+k]=v}};
const may=async n=>{ten=n;const K=await import('../js/kho.js?'+n);return{n,K,goc:'',lam(f){ten=n;return f(K)}}};
let xa=null,hong=0;const dung=(t,b,x='')=>{if(!b)hong++;console.log(b?'đạt':'HỎNG',t,b?'':x)};
const bo=m=>m.lam(K=>{if(!xa){xa=K.xuat();m.goc=xa;return}const r=K.gopXa(m.goc,JSON.parse(xa));xa=r.ra;m.goc=r.ra;return r.moi});
const ng=n=>Math.floor(Math.random()*n),nay=(await may('t')).K.homNay();
{const A=await may('a1'),B=await may('b1');A.lam(K=>{K.hoc(1,0,0);K.hoc(1,1,1);K.kho.d.bai[1]={toa:1};K.cau('p5-1',1);K.kho.d.cd.am=0;K.kho.d.cd.thi='2027-03-01';K.luu()});B.lam(K=>{K.hoc(2,0,0);K.cau('p5-2',0,2);K.kho.d.cd.to=20;K.luu()});
 bo(A);bo(B);bo(A);const d=A.K.kho.d,f=B.K.kho.d;dung('hai máy có sẵn sổ, đồng bộ lần đầu thì giữ đủ cả hai',d.tu['1.0']&&d.tu['2.0']&&f.tu['1.1']&&f.cau['p5-1']&&d.cau['p5-2']?.k===1);
 dung('âm lượng mỗi máy một kiểu, ngày thi thì đi theo người',d.cd.am===0&&f.cd.am===1&&f.cd.to===20&&d.cd.to===60&&f.cd.thi==='2027-03-01');
 dung('hai sổ giống nhau',A.lam(K=>K.xuat())===B.lam(K=>K.xuat())||JSON.stringify(sx(JSON.parse(A.lam(K=>K.xuat()))))===JSON.stringify(sx(JSON.parse(B.lam(K=>K.xuat())))));
 const n0=d.ngay[nay];A.lam(K=>{K.hoc(3,0,0);K.hoc(3,1,0)});B.lam(K=>{K.hoc(4,0,0)});bo(A);bo(B);bo(A);dung('số lượt trong ngày cộng của cả hai máy',d.ngay[nay]===n0+3&&f.ngay[nay]===n0+3,[n0,d.ngay[nay],f.ngay[nay]]);
 bo(A);bo(B);bo(A);dung('đồng bộ lại nhiều lần không cộng thêm',d.ngay[nay]===n0+3);
 A.lam(K=>K.sao(1,0));bo(A);bo(B);dung('đánh dấu truyền sang',f.tu['1.0'].s===1);B.lam(K=>K.sao(1,0));bo(B);bo(A);dung('bỏ đánh dấu cũng truyền sang',!d.tu['1.0'].s);
 A.lam(K=>{K.kho.d.de[1]={dang:{kieu:'ca',ph:'nghe',tl:'A'.repeat(200),q:3,co:[],con:100,tg:{},tb:{},xem:0}};K.luu()});bo(A);bo(B);dung('đề làm dở mở tiếp được ở máy kia',f.de[1]?.dang?.q===3);
 const giu=d.de[1];B.lam(K=>{const x=K.kho.d.de[1];x.kq={t:5,tl:'B'.repeat(200),kieu:'ca',tg:{},tb:{},lc:300,rc:300,dl:1,dr:1,tl2:100,tr2:100};delete x.dang;K.luu()});bo(B);bo(A);dung('nộp ở máy kia thì máy này hết làm dở',!d.de[1].dang&&d.de[1].kq.lc===300);dung('sổ sửa tại chỗ',giu===d.de[1]);
 A.lam(K=>{K.kho.d.tc.do.no=1;K.kho.d.tc.mac.x='no';K.kho.d.tc.an=nay;K.luu()});B.lam(K=>{K.kho.d.tc.do.mu=1;K.kho.d.tc.mac.c='mu';K.luu()});bo(A);bo(B);bo(A);dung('đồ mặc và cá khô của Phộng và Mai gộp đủ cả hai máy',d.tc.do.no===1&&d.tc.do.mu===1&&f.tc.do.no===1&&f.tc.do.mu===1&&d.tc.mac.x==='no'&&d.tc.mac.c==='mu'&&f.tc.mac.x==='no'&&f.tc.mac.c==='mu'&&f.tc.an===nay)}
{const A=await may('a2'),B=await may('b2');A.lam(K=>{K.hoc(1,0,0);K.nhip(20);K.luu()});const ma=await A.lam(K=>K.maSaoLuu());ten='b2';await B.K.napMa(ma);bo2();function bo2(){xa=null}bo(A);bo(B);bo(A);dung('sổ chép bằng mã rồi mới đồng bộ thì không bị nhân đôi',A.K.kho.d.ngay[nay]===21&&B.K.kho.d.ngay[nay]===21,A.K.kho.d.ngay[nay])}
function sx(x){return Array.isArray(x)?x.map(sx):x&&typeof x=='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,sx(x[k])])):x}
{let mat=0,lech=0,dem=0;for(let v=0;v<60;v++){xa=null;const M=[await may('r'+v+'x'),await may('r'+v+'y'),await may('r'+v+'z')],da=new Set(),cau=new Set();let luot=0;
  for(let i=0;i<60;i++){const m=M[ng(3)];if(Math.random()<.3){bo(m);continue}m.lam(K=>{const b=1+ng(6),j=ng(15),c='p5-'+ng(20);[()=>{K.hoc(b,j,ng(2));da.add(b+'.'+j)},()=>{K.cau(c,ng(2),1);cau.add(c)},()=>{if(K.daHoc(b,j))K.on(b,j,ng(2));else return luot--},()=>{K.viec('tcn');K.nhip();K.luu()}][ng(4)]();luot++})}
  for(let q=0;q<2;q++)for(const m of M)bo(m);const S=M.map(m=>JSON.stringify(sx(JSON.parse(m.lam(K=>K.xuat())))));if(new Set(S).size>1)lech++;for(const m of M){for(const k of da)if(!(m.K.kho.d.tu[k]?.b>0))mat++;for(const c of cau)if(!m.K.kho.d.cau[c])mat++}dem+=luot-M[0].K.kho.d.ngay[nay]}
 dung('60 lượt ngẫu nhiên, ba máy: cuối cùng giống hệt nhau',!lech,lech);dung('không mất từ hay câu nào',!mat,mat);console.log('   lượt học đếm hụt trên 60 lượt thử:',dem)}
console.log(hong?hong+' mục hỏng':'gộp sổ: đạt hết');process.exit(hong?1:0);
