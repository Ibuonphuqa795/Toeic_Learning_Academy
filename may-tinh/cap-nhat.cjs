// Tự lấy nội dung mới từ trang web, dùng từ lần mở sau. Vỏ ứng dụng (Electron) thì bo-cai.cjs lo.
// Tệp tải về đặt tên theo mã băm nên tệp nào không đổi thì không tải lại, tải dở thì lần sau tải tiếp.
const fs=require('fs'),path=require('path'),{createHash}=require('crypto');
const VO=1;// xem VO trong tools/ban.mjs
const doc=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){return null}};
const ghi=(f,b)=>{fs.writeFileSync(f+'.tam',b);fs.renameSync(f+'.tam',f)};
const hop=b=>!!b&&typeof b.so==='string'&&Number.isInteger(b.luc)&&Number.isInteger(b.vo)&&!!b.tep&&typeof b.tep==='object'&&['index.html','js/app.js'].every(f=>b.tep[f])&&Object.entries(b.tep).every(([p,h])=>/^\w[\w.\/-]*$/.test(p)&&!p.includes('..')&&/^[0-9a-f]{64}$/.test(h));
module.exports=({goc,kho,tai})=>{
  const san=doc(path.join(goc,'data/ban.json')),fBan=path.join(kho,'ban.json'),fTinh=path.join(kho,'tinh.json'),oTep=path.join(kho,'tep'),blob=h=>path.join(oTep,h);
  let ban=null,may=null,tinh=doc(fTinh)||{},chay=false;const luu=()=>{try{fs.mkdirSync(kho,{recursive:true});ghi(fTinh,JSON.stringify(tinh))}catch(e){}},co=(b,p)=>san.tep[p]===b.tep[p]||fs.existsSync(blob(b.tep[p]));
  const bo=()=>{tinh={hong:ban.so,truoc:tinh.truoc};luu();if(doc(fBan)?.so===ban.so)fs.rmSync(fBan,{force:true});ban=null};
  return{
    // chọn bản để chạy: bản đã tải nếu mới hơn bản trong bộ cài và đủ tệp. Mở ba lần liền không lên thì bỏ.
    chon(){ban=null;if(!san)return;const b=doc(fBan);if(!b)return;
      if(!hop(b)||b.luc<=san.luc||b.vo>VO||!Object.keys(b.tep).every(p=>co(b,p))){fs.rmSync(kho,{recursive:true,force:true});tinh={truoc:tinh.truoc};return}
      ban=b;if(tinh.so!==b.so)tinh={hong:tinh.hong,truoc:tinh.truoc,so:b.so,thu:0};if(tinh.thu>=3)return bo();tinh.thu++;luu()},
    dang:()=>ban&&ban.so,
    may:()=>may,// bản đầu tiên có vỏ mới nhất, đọc từ trang web
    // đúng một lần sau mỗi lần đổi bản, để xóa mã đã dịch sẵn của bản trước
    vuaDoi(){const s=(ban||san||{}).so;if(!s||tinh.truoc===s)return false;tinh.truoc=s;luu();return true},
    on(){if(ban&&tinh.thu){tinh.thu=0;luu()}},// trang đã lên, hoặc người dùng tự thoát
    hong(){if(ban)bo()},
    duong(p){return ban&&ban.tep[p]&&ban.tep[p]!==san.tep[p]?blob(ban.tep[p]):path.join(goc,p)},
    // trả về 'moi' (đã tải xong), 'cu' (không có gì mới), 'vo' (cần bộ cài mới), 'bo' (bản đã hỏng), 'loi' (mất mạng, tải dở)
    async xem(){if(!san||chay)return'cu';chay=true;try{
      const m=JSON.parse(String(await tai('data/ban.json?t='+Date.now()))),nay=[san,ban,doc(fBan)].filter(hop);if(!hop(m))return'loi';may=/^\d+\.\d+\.\d+$/.test(m.may||'')?m.may:null;
      if(nay.some(b=>b.so===m.so||b.luc>=m.luc))return'cu';if(m.vo>VO)return'vo';if(m.so===tinh.hong)return'bo';
      fs.mkdirSync(oTep,{recursive:true});const can=[...new Map(Object.entries(m.tep).filter(([p])=>!co(m,p)).map(([p,h])=>[h,p]))];let hong=null;
      await Promise.all([0,1,2,3].map(async()=>{while(can.length&&!hong){const[h,p]=can.pop();try{const b=await tai(p+'?v='+h.slice(0,12));if(createHash('sha256').update(b).digest('hex')!==h)throw Error('sai mã '+p);ghi(blob(h),b)}catch(e){hong=e}}}));
      if(hong)return'loi';ghi(fBan,JSON.stringify(m));
      const giu=new Set([...Object.values(m.tep),...Object.values(ban?ban.tep:{})]);for(const f of fs.readdirSync(oTep))if(!giu.has(f))fs.rmSync(blob(f),{force:true});
      return'moi'}catch(e){return'loi'}finally{chay=false}}}};
